/* PENJELASAN MENDALAM PK — bahasa santai, dari nol.
   D(idBab, [ [judul, [paragraf], [langkah contoh], 'awas…', 'idAnimasi'] ]) */
window.DALAM = window.DALAM || {};
window.D = (id, arr) => DALAM[id] = arr.map(([h,p,cth,awas,anim]) => ({h,p,cth,awas,anim}));

D('pk0',[
['Soal P vs Q itu apa sih?',['Bayangkan ada **timbangan**. Di kiri ada benda P, di kanan benda Q. Tugasmu cuma bilang: mana yang lebih berat, sama berat, atau **tidak bisa dipastikan**.','Kamu tidak selalu harus tahu angka persisnya. Cukup tahu siapa yang lebih besar.'],['P = 3 × 99, Q = 300.','3 × 99 = 3 × 100 − 3 = 297.','Jadi P < Q. Selesai tanpa hitung panjang.'],'Pilihan "tidak dapat ditentukan" dipakai kalau kamu bisa menemukan **dua contoh** yang hasilnya berbeda.'],
['Jurus "coba dua contoh"',['Kalau ada huruf yang nilainya bebas, coba beberapa angka yang **karakternya beda**: nol, satu, negatif, pecahan, dan angka besar.','Kalau sekali menang P dan sekali menang Q, jawabannya pasti **tidak dapat ditentukan**.'],['P = x², Q = x.','Coba x = 2 → 4 vs 2, P menang.','Coba x = 0,5 → 0,25 vs 0,5, Q menang.','Jadi tidak dapat ditentukan.'],'Jangan cuma mencoba bilangan bulat positif. Di situlah soal menjebak.'],
['Kecukupan data: "cukup" bukan berarti "ya"',['Di sini kamu tidak diminta menjawab soalnya. Kamu diminta menilai: **informasinya cukup atau tidak** untuk memberi satu jawaban pasti.','Jawaban **"pasti TIDAK"** juga dihitung **cukup**. Yang tidak cukup itu kalau jawabannya "kadang ya, kadang tidak".'],['Apakah x genap? (1) x = 2k + 1 dengan k bulat.','Dari (1), x pasti ganjil.','Jawabannya pasti "tidak", jadi (1) CUKUP.'],'Nilai (1) dan (2) **sendiri-sendiri dulu**. Baru gabungkan kalau dua-duanya gagal.','ds'],
['Urutan berpikir yang aman',['Langkah 1: tulis pertanyaannya dalam bentuk paling sederhana. Misalnya "apakah a₂₀₂₅ genap?" ternyata sama dengan "apakah a₁ genap?".','Langkah 2: cek pernyataan (1). Langkah 3: lupakan (1), cek (2). Langkah 4: kalau dua-duanya gagal, gabungkan.'],['(1) saja cukup, (2) tidak → A.','(2) saja → B. Harus berdua → C.','Masing-masing cukup → D. Tetap gagal → E.']]
]);

D('pk1',[
['Pembagian itu cuma "bagi-bagi permen"',['Punya 17 permen, dibagikan ke 5 anak sama rata. Tiap anak dapat **3**, sisa **2** di tanganmu.','Tulisannya: **17 = 5 × 3 + 2**. Angka 5 itu pembagi, 3 hasil bagi, 2 sisa.','Sisa harus **lebih kecil** dari banyak anak. Kalau sisanya 5 atau lebih, masih bisa dibagi satu putaran lagi.'],['38 dibagi 7?','7 × 5 = 35, sisa 3.','Jadi 38 = 7 × 5 + 3.'],'Sisa tidak pernah negatif.','sisa'],
['Kenapa trik "jumlah digit" bisa bekerja?',['Angka 10 kalau dibagi 9 sisanya 1. Angka 100 juga sisa 1. 1.000 juga.','Jadi 261 = 2×100 + 6×10 + 1. Kalau dilihat sisanya saja, tinggal **2 + 6 + 1 = 9**.','Itu sebabnya untuk 3 dan 9 kita cukup menjumlahkan digit.'],['4a2 habis dibagi 9.','4 + a + 2 = 6 + a harus kelipatan 9.','a = 3.'],'Trik jumlah digit **hanya** untuk 3 dan 9, bukan 4 atau 8.'],
['Deret bilangan bersisa',['Bilangan yang bersisa 3 jika dibagi 7 itu: 3, 10, 17, 24, … Jaraknya selalu 7, seperti **anak tangga**.','Untuk tahu banyaknya, hitung: (anak tangga terakhir − pertama) ÷ tinggi anak tangga, lalu **tambah 1**.'],['Dua digit, sisa 3 dibagi 7: 10 sampai 94.','(94 − 10) ÷ 7 + 1 = 13 bilangan.','Jumlahnya = 13 × (10 + 94) ÷ 2 = 676.'],'Jangan lupa +1. Ini kesalahan paling sering.'],
['Jurus "sisa negatif" (kurang sekian)',['"Dibagi 6 sisa 4" sama artinya dengan **"kurang 2"** supaya pas.','Kalau dua syarat sama-sama kurang 2, bilangannya = kelipatan KPK dikurangi 2.'],['Dibagi 6 sisa 4, dibagi 8 sisa 6.','Keduanya kurang 2 → m = 24k − 2.','Dibagi 24 sisanya 22.']]
]);

D('pk2',[
['Bilangan prima: batu bata semua angka',['Setiap angka bisa dibongkar jadi perkalian **bilangan prima**, seperti rumah lego dibongkar jadi balok kecil.','Prima = cuma bisa dibagi 1 dan dirinya: 2, 3, 5, 7, 11, 13, 17, 19, 23. Angka 1 **bukan** prima.'],['60 = 2 × 30 = 2 × 2 × 15 = 2 × 2 × 3 × 5.','Ditulis 2² × 3 × 5.'],'Mulai membagi dari prima terkecil supaya tidak ada yang terlewat.'],
['FPB dan KPK pakai gambar dua lingkaran',['Taruh balok prima milik A di lingkaran kiri, milik B di kanan. Balok yang **sama-sama dimiliki** ditaruh di tengah.','**FPB** = kalikan yang di tengah saja. **KPK** = kalikan semua yang ada di gambar (yang tengah cukup sekali).'],['12 = 2·2·3 dan 18 = 2·3·3.','Tengah: 2 dan 3 → FPB = 6.','Semua: 2·(2·3)·3 → KPK = 36.'],'FPB ambil pangkat terkecil, KPK pangkat terbesar. Jangan tertukar.','venn'],
['Menghitung banyak faktor tanpa mendaftar',['72 = 2³ × 3². Faktor 72 dibuat dengan **memilih** berapa balok 2 (0,1,2,3: ada 4 pilihan) dan berapa balok 3 (0,1,2: ada 3 pilihan).','4 × 3 = 12 faktor. Makanya rumusnya (pangkat + 1) dikalikan.'],['45 = 3² × 5.','(2+1)(1+1) = 6 faktor: 1,3,5,9,15,45.']],
['Kuadrat dan kubik sempurna',['Kuadrat sempurna = semua pangkat primanya **genap**. Kubik sempurna = semua pangkat **kelipatan 3**.','Kurang berapa? Tinggal tambahkan balok sampai pangkatnya pas.'],['∛(5² × 7² × p) bulat.','Butuh satu 5 dan satu 7 lagi.','p = 35.']]
]);

D('pk3',[
['Pangkat = perkalian berulang',['2⁵ artinya 2 × 2 × 2 × 2 × 2. Angka 5 cuma menghitung **berapa banyak angka 2**.','Kalau 2³ × 2² digabung, jumlah angka 2-nya 3 + 2 = 5. Itu sebabnya pangkat **dijumlah**.'],['2⁵ ÷ 2² : lima angka 2 di atas, dua di bawah.','Dua saling coret → tersisa 2³.'],'Basisnya harus sama. 2³ × 3² tidak bisa dijumlah pangkatnya.','pangkat'],
['Akar = kebalikan pangkat',['√ bertanya: "angka berapa dikali dirinya sendiri?". √49 = 7.','Untuk pangkat besar, akar kuadrat cukup **membagi pangkat dengan 2**, akar kubik membagi dengan 3.'],['√(16⁶) = √(2²⁴) = 2¹².'],'√(a² + b²) **bukan** a + b. Coba √(9+16) = 5, bukan 7.'],
['Angka raksasa? Jangan dihitung',['Soal seperti 70²⁰²⁶ memang tidak untuk dihitung. Cari bagian atas dan bawah yang **bisa saling coret**.'],['70²⁰²⁶ ÷ 70²⁰²⁵ = 70¹ = 70.','Kalau masih dibagi 7: 70 ÷ 7 = 10.']],
['Perilaku angka pecahan dan negatif',['Untuk angka antara 0 dan 1: makin dipangkatkan makin **kecil**, makin diakarkan makin **besar**.','Untuk angka negatif: pangkat genap jadi positif, pangkat ganjil tetap negatif. Gambar di **garis bilangan** biar tidak pusing.'],['b = −1/8: b³ = −1/512, ∛b = −1/2.','Urutan: ∛b < b < b³.']]
]);

D('pk4',[
['Simbol aneh itu cuma "resep"',['Soal memberi resep: a ♣ b = 2a − b + 3. Huruf a artinya angka **sebelum** simbol, b angka **sesudahnya**.','Kamu tinggal menempelkan angka ke resep. Tidak perlu hafal apa pun.'],['5 ♣ 4 = 2·5 − 4 + 3 = 9.'],'5 ♣ 4 tidak sama dengan 4 ♣ 5. Posisi penting!'],
['Kotak operasi: baca mendatar dan menurun',['Di soal UTBK ada kotak berbentuk bingkai dengan tengah hitam. **Sisi atas** dibaca ke kanan, **sisi kiri** dibaca ke bawah, dan sisi lain mengikuti.','Cari dulu persamaan yang hanya punya **satu** kotak kosong. Dari situ yang lain terbuka satu per satu.'],['Atas: 6 ÷ P = 2 → P = 3.','Kiri: 6 + 2 = Q → Q = 8.','Bawah: 8 # 9 = −1 → # adalah minus.','Q # P = 8 − 3 = 5.']],
['Urutan operasi',['Kurung dulu, lalu pangkat, lalu kali dan bagi (dari kiri), terakhir tambah dan kurang (dari kiri).'],['10 − 2 × 3 = 10 − 6 = 4, bukan 24.']]
]);

D('pk5',[
['Fungsi = mesin penjual otomatis',['Kamu masukkan sesuatu (x), mesin mengeluarkan sesuatu (f(x)). Aturan mesinnya tertulis.','f(x) = 2x + 3 artinya: "apa pun yang masuk, **dikali 2 lalu ditambah 3**".'],['f(5) = 13.','f(a) = 2a + 3.','f(a+1) = 2(a+1) + 3 = 2a + 5.'],'f(a + b) biasanya **tidak sama** dengan f(a) + f(b).','mesin'],
['Fungsi bercabang: pintu yang berbeda',['Mesinnya punya beberapa pintu. Sebelum masuk, **cek tiketmu**: x negatif lewat pintu A, x nol atau positif lewat pintu B, atau ganjil/genap.','Setelah keluar, angka barunya harus **cek tiket lagi**.'],['[2) : 2 genap positif → (4+2)/2 = 3.','1 − 3 = −2 : genap negatif → 2·4 + 1 = 9.']],
['Komposisi dan invers',['**Komposisi** f(g(x)): mesin g dulu, hasilnya dimasukkan ke mesin f. Kerjakan dari **dalam**.','**Invers** memutar mesin mundur. Mau tahu f⁻¹(10)? Tanya saja: "x berapa yang menghasilkan 10?"'],['g(x) = x² + 1, x ≥ 0. g⁻¹(10)?','x² + 1 = 10 → x = 3.']],
['Fungsi dijepit dua batas',['Kalau A(x) < f(x) < B(x), cukup masukkan x yang ditanya ke A dan B. Nilai f pasti ada **di antara** keduanya.'],['3^(3−1) < f(3) < 3·9 + 1.','9 < f(3) < 28, jadi 7 dan 9 tidak mungkin.'],'Tanda < artinya ujungnya tidak boleh ikut.']
]);

D('pk6',[
['Koordinat: alamat sebuah titik',['(3, 2) artinya dari titik tengah, jalan **3 ke kanan** lalu **2 ke atas**. Negatif berarti ke kiri atau ke bawah.','Ingat: **x dulu** (datar), baru y (tegak). Seperti masuk lift: jalan dulu, baru naik.'],['(−4, 1): 4 ke kiri, 1 ke atas.']],
['Gradien = kemiringan tanjakan',['Gradien m menjawab: "kalau maju 1 langkah, naik berapa?"','m positif → garis **menanjak**. m negatif → **menurun**. m = 0 → rata.','c adalah tempat garis memotong sumbu y, yaitu nilai y saat x = 0.'],['Dari (1,2) ke (4,11): naik 9, maju 3.','m = 9 ÷ 3 = 3.','y = 3x + c, masukkan (1,2): c = −1.'],'Hitung naik dibagi maju, jangan terbalik.','gradien'],
['Parabola: lemparan bola',['y = ax² + bx + c bentuknya seperti lintasan bola. a positif → mangkuk (terbuka ke atas). a negatif → gunung.','Parabola **simetris**. Kalau dua titik punya tinggi sama, puncaknya pas di **tengah-tengah** keduanya.'],['Tinggi sama di x = 1 dan x = 5.','Sumbu simetri x = 3.'],undefined,'parabola'],
['Diskriminan: berapa kali bertemu?',['Saat dua grafik disamakan, muncul ax² + bx + c = 0. Angka **D = b² − 4ac** memberi tahu banyak titik temu.','D > 0: dua titik. D = 0: menyinggung. D < 0: tidak bertemu.'],['y = 2x + k menyinggung y = x² − 4x + 12.','x² − 6x + 12 − k = 0, D = 0.','36 = 4(12 − k) → k = 3.']]
]);

D('pk7',[
['Persamaan = timbangan seimbang',['Tanda "=" artinya dua sisi timbangan **sama berat**. Boleh tambah, kurang, kali, bagi, asal **dua sisi** diperlakukan sama.'],['3x + 2 = 14.','Kurangi 2 di dua sisi: 3x = 12.','Bagi 3: x = 4.']],
['Banyak variabel? Pakai "paket"',['Soal sering tidak butuh nilai tiap huruf. Kalau (2d + 5e) muncul berulang, anggap itu **satu paket** bernama U.','Kamu juga boleh menjumlahkan atau mengurangkan dua persamaan.'],['U = −4 dan U + 2f = 4.','−4 + 2f = 4 → f = 4.']],
['Kuadrat tidak pernah negatif',['Angka apa pun dikuadratkan hasilnya **0 atau positif**. Jadi 16 − (x² + y²) paling besar cuma 16, karena yang dikurangi tidak bisa negatif.'],['P = 25 − (a−3)² − (b+1)².','Paling besar 25, jadi P < 26.']],
['Soal cerita: terjemahkan dulu',['Beri nama pada yang dicari, lalu ubah **satu kalimat jadi satu persamaan**.'],['"Gaji X dua tahun lalu 2 kali gaji Y".','X_dulu = 2 × Y_dulu.']]
]);

D('pk8',[
['Kenalan dengan segitiga siku-siku',['Ada satu sudut 90°. Sisi terpanjang di depan sudut itu namanya **miring**.','Pilih sudut α. Sisi di seberangnya = **depan**, sisi yang menempel = **samping**. Kalau α pindah, depan dan samping ikut tertukar.'],['Sisi 3, 4, 5: miringnya 5.','3² + 4² = 9 + 16 = 25 = 5².'],undefined,'pythagoras'],
['sin, cos, tan cuma perbandingan',['Mereka menjawab "seberapa panjang sisi ini dibanding sisi itu?".','**SinDeMi**, **CosSaMi**, **TanDeSa**.'],['cos α = 3/4 → samping 3, miring 4.','depan = √(16 − 9) = √7.','tan α = √7/3.']],
['Dua sudut lancip itu berpasangan',['Kalau satu sudut α, yang lain 90° − α. Sisi "depan" bagi yang satu adalah "samping" bagi yang lain.','Jadi sin yang satu = cos yang lain, dan tan-nya saling terbalik.'],['tan α = √7/3.','tan(90° − α) = 3/√7.']],
['Sudut istimewa',['30°: sin = 1/2. 45°: sin = cos = √2/2. 60°: sin = √3/2.','Tidak usah dihafal mati: gambar segitiga sama sisi yang dibelah dua.'],['Sisi 2 dibelah: alas 1, tinggi √3.']]
]);

D('pk9',[
['Luas itu menghitung ubin',['Persegi panjang 4 × 3 berisi 12 ubin. **Segitiga** adalah setengah persegi panjang, makanya ½ × alas × tinggi.','**Tinggi** harus **tegak lurus** dengan alas, bukan sisi miringnya.'],['Alas 6, tinggi 4 → segitiga 12, jajargenjang 24.']],
['Geometri di kertas koordinat',['Dua titik dengan y sama membentuk garis datar. Panjangnya selisih x. Jarak titik lain ke garis itu selisih y.'],['K(2,3), L(8,3), M(6,8).','KL = 6, tinggi = 8 − 3 = 5.','Luas = 15.']],
['Titik yang "bebas bergerak"',['Kalau soal hanya bilang "E ada di ruas garis CD", E boleh **di mana saja**. Geser ke ujung-ujungnya dan lihat apakah jawabannya berubah.'],['Rasio luas ABE : ABC = DE : CD.','Bisa 0 sampai 1, jadi tidak dapat ditentukan.']],
['Menghitung persegi di kisi',['Hitung **per ukuran**: 1×1, lalu 2×2, dan seterusnya. Pastikan **keempat sisinya benar-benar tergaris**. Ada garis yang sengaja dibuat terputus!'],['Soal 2025: 8 persegi 1×1 dan 4 persegi 2×2.','Total 12.'],'Perhatikan garis yang hilang di tengah gambar.'],
['Volume limas',['Limas itu "kerucut bersudut". Volumenya **sepertiga** dari prisma: V = ⅓ × luas alas × tinggi.'],['V = 30, luas alas 15 → tinggi = 6.']]
]);

D('pk10',[
['Bagian-bagian pizza',['**Jari-jari** r: dari tengah ke pinggir. **Diameter** = 2r. **Juring**: potongan pizza. **Busur**: pinggiran rotinya.','π kira-kira 22/7. Di PK biasanya π dibiarkan saja.'],['r = 4: keliling 8π, luas 16π.']],
['Semua sebanding dengan sudut',['Potongan 90° itu seperempat pizza. Maka busurnya seperempat keliling, dan luasnya seperempat luas.','Cukup cari **pecahannya** sekali, lalu pakai untuk busur maupun luas.'],['Busur π dari keliling 6π → 1/6.','Sudut 60°, luas juring 9π/6 = 1,5π.'],undefined,'juring'],
['Sudut pusat vs sudut keliling',['Sudut pusat titiknya di **tengah**. Sudut keliling titiknya di **pinggir**.','Kalau keduanya menghadap busur yang sama, sudut keliling **setengah** dari sudut pusat.'],['Pusat 120° → keliling 60°.'],'Cek dulu titik C di busur besar atau kecil.'],
['Lingkaran berlapis',['Keliling = 2πr. Kalau jari-jari beberapa lingkaran membentuk pola, cari **selisihnya** dulu.'],['40, 24, 16, 12: selisih 16, 8, 4 (dibagi 2 terus).','Berikutnya 10, 9, 8,5.']]
]);

D('pk11',[
['Kenalan dengan kubus',['Kubus punya **8 titik sudut, 12 rusuk, 6 sisi**. Semua rusuk sama panjang (s).','Diagonal sisi = s√2. Diagonal ruang = s√3. Luas permukaan = 6s². Volume = s³.'],['s = 6: luas 216, volume 216.']],
['Jurus koordinat: tidak perlu membayangkan',['Taruh satu sudut di (0,0,0). Tiga angka artinya: **maju, ke samping, naik**.','Titik tengah = rata-rata dua ujung. Jarak = Pythagoras tiga arah.'],['M tengah BC = (6,3,0), H = (0,6,6).','Jarak = √(36 + 9 + 36) = 9.']],
['Bangun baru: antiprisma',['Ambil prisma, **putar tutupnya 45°**, lalu hubungkan dengan segitiga zig-zag.','Antiprisma segiempat: 10 sisi (2 persegi + 8 segitiga), 16 rusuk, 8 titik sudut.'],['Hitung rusuk: 4 bawah + 4 atas + 8 zig-zag.'],'Rusuknya 16, bukan 12 seperti kubus.']
]);

D('pk12',[
['Barisan itu antrean angka',['Tiap angka punya nomor antrean: U1, U2, U3, …','**Aritmetika**: tiap langkah **ditambah** angka yang sama. **Geometri**: tiap langkah **dikali** angka yang sama.'],['3, 7, 11 → beda 4, U10 = 3 + 9×4 = 39.','3, 6, 12 → rasio 2, U6 = 3 × 2⁵ = 96.']],
['Ganjil dan genap',['Ditambah angka **ganjil** → ganjil jadi genap, genap jadi ganjil. Jadi bergantian.','Ditambah angka **genap** → jenisnya tetap.'],['Beda −3: genap, ganjil, genap, ganjil.','U2025 (nomor ganjil) sejenis dengan U1.']],
['Rasio negatif: tanda kelap-kelip',['Dikali negatif membalik tanda: +, −, +, −. Jadi cukup tahu tanda U1 dan nomornya ganjil atau genap.'],['U5 = −2, r = −2 → U1 = −2/16.','U15 (ganjil) tandanya sama dengan U1: negatif.']],
['Pola yang menyusut',['Kalau selisihnya sendiri membentuk geometri (16, 8, 4, 2), teruskan selisihnya dulu, baru angkanya.'],['40, 24, 16, 12, 10, 9, 8,5.']]
]);

D('pk13',[
['Aturan "dan" dikali, "atau" ditambah',['Punya 3 baju **dan** 2 celana → 3 × 2 = 6 gaya. Mau naik 3 bus **atau** 2 kereta → 3 + 2 = 5 cara.'],['Plat 2 huruf dari A,B,C boleh sama: 3 × 3 = 9.'],undefined,'pohon'],
['Permutasi atau kombinasi?',['Tanya: **kalau urutannya ditukar, hasilnya beda tidak?**','Ketua-wakil ditukar → beda (permutasi). Dua orang piket ditukar → sama saja (kombinasi).'],['Dari 5 orang: ketua & wakil = 5×4 = 20.','Tim 2 orang = 20 ÷ 2 = 10.'],undefined,'permkom'],
['Tanda seru (faktorial)',['n! = n × (n−1) × … × 1. Artinya banyak cara **mengantrekan** n orang.'],['4! = 24, 5! = 120.']],
['Ikat dan sisip',['**Harus nempel**: ikat jadi satu orang, lalu jangan lupa susunan di dalam ikatan.','**Tidak boleh nempel**: antrekan yang lain dulu, lalu selipkan di celahnya.'],['5 huruf, AB nempel: 4! × 2 = 48.','Tidak nempel: 120 − 48 = 72.']],
['Peluang dari nol',['Peluang = **yang kamu mau** ÷ **semua yang mungkin**. Nilainya selalu 0 sampai 1.','Susah menghitung "yang mau"? Hitung **kebalikannya** lalu kurangkan dari 1.'],['Dadu: peluang genap 3/6.','Minimal satu angka 6 dari dua dadu: 1 − (5/6)² = 11/36.']]
]);

D('pk14',[
['Empat teman: mean, median, modus, jangkauan',['**Mean**: kumpulkan semua lalu bagi rata. **Median**: yang berdiri di tengah barisan. **Modus**: yang paling sering muncul. **Jangkauan**: jarak si terbesar dan terkecil.'],['2, 3, 3, 8, 9: mean 5, median 3, modus 3, jangkauan 7.']],
['Urutkan dulu!',['Median dan jangkauan hanya benar kalau datanya sudah **diurutkan**. Soal sering sengaja mengacaknya. Baca juga: diurutkan dari kecil atau dari besar?'],['2,4,8,3,6,5,7,8,4 dari besar: 8,8,7,6,5,4,4,3,2.','Posisi ke-3 = 7, ke-8 = 3.'],'Kalau datanya genap, median = rata-rata dua yang di tengah.'],
['Trik rata-rata',['Jumlah semua data = rata-rata × banyak data. Dari situ angka yang hilang langsung ketemu.'],['7 data rata-rata 8 → jumlah 56.','Yang diketahui 44, jadi x = 12.']]
]);

D('pk15',[
['Persen = per seratus',['25% artinya 25 dari tiap 100, sama dengan **¼**. Untuk mencari 25% dari 80, kalikan 0,25 × 80 = 20.'],['10% dari 3.500.000 = 350.000.','5% tinggal setengahnya: 175.000.'],undefined,'persen'],
['Naik dan turun',['Naik 20% → kali **1,2**. Turun 20% → kali **0,8**.','Naik 20% lalu turun 20% **tidak** kembali ke awal: 1,2 × 0,8 = 0,96.'],['100 → 120 → 96.'],'Persen kedua dihitung dari angka yang baru.'],
['Perbandingan',['Perbandingan 7 : 5 : 4 artinya totalnya dibagi jadi 16 "kotak". Cari dulu nilai satu kotak.'],['Total 160 barang, 7:5:4 → 1 kotak = 10.','Jadi 70, 50, 40.']],
['Kenaikan tetap tiap tahun',['Kalau gaji naik Rp100.000 tiap tahun, buat **garis waktu**: 2 tahun lalu, sekarang, 2 tahun lagi. Isi pelan-pelan.'],['X sekarang 5,8 jt → dua tahun lalu 5,6 jt.','Y dulu = 2,8 jt → dua tahun lagi Y = 2,8 + 0,4 = 3,2 jt.']]
]);
