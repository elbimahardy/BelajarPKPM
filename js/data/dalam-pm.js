D('pm1',[
['Mulai dari kotak kosong',['Gambar **satu kotak untuk tiap keputusan**. Isi tiap kotak dengan banyak pilihannya, lalu kalikan.','Orang yang sudah terpakai tidak bisa dipilih lagi, jadi pilihan berikutnya berkurang.'],['25 orang, ketua-bendahara-sekretaris, sekretaris perempuan (10 orang).','Isi sekretaris dulu: 10. Lalu 24, lalu 23.','10 × 24 × 23 = 5.520.'],'Kotak yang punya syarat **diisi pertama**.','pohon'],
['Memilih tanpa jabatan',['Kalau cuma "pilih 4 penyanyi", tidak ada urutan. Pakai C(n, r): hitung seperti berurutan, lalu **bagi** dengan banyak cara menukar mereka.'],['C(5,2) = (5×4)/(2×1) = 10.','C(10,4) = 210.'],undefined,'permkom'],
['Gabungan kasus "atau"',['"1 laki-laki 2 perempuan **atau** 2 laki-laki 1 perempuan": hitung masing-masing, lalu **jumlahkan**.'],['15 L, 10 P: 15×45 + 105×10 = 1.725.','Dibagi C(25,3) = 2.300 → 3/4.']],
['Peluang bersyarat',['Kata "**jika diketahui**" artinya sebagian kemungkinan sudah dicoret. Yang tersisa jadi penyebut baru.'],['Dua anak, diketahui minimal satu perempuan.','Sisa: PP, PL, LP. Peluang keduanya perempuan 1/3, bukan 1/2.'],undefined,'sempit'],
['Meja bundar',['Di meja bundar tidak ada "kursi nomor 1". Jadi **dudukkan satu orang sebagai patokan**, sisanya baru disusun.'],['D patokan, E di seberang.','A-B di satu sisi: 2 × 2 = 4, lalu C-F: 2.','Total 8.']]
]);

D('pm2',[
['Kenali polanya dulu',['Tulis **selisih** antar angka. Selisih tetap → aritmetika. Dibagi hasilnya tetap → geometri. Selisihnya naik teratur → bertingkat.'],['150, 214, 262: selisih 64, 48.','48 ÷ 64 = ¾ → selisihnya geometri.']],
['Rumus Un tidak perlu dihafal buta',['Aritmetika: mulai dari a, lalu melangkah **(n − 1) kali**. Dari suku 1 ke suku 5 hanya 4 langkah.'],['Lari 2,3 km naik 0,25: pekan 24 = 2,3 + 23×0,25 = 8,05.'],'Kalau ada batas, sesudah batas angkanya berhenti. Jumlahkan dua bagian terpisah.'],
['Deret tak hingga',['Bayangkan cokelat: kamu makan setengah, lalu setengah sisanya, terus begitu. Tidak pernah lebih dari **satu** cokelat.','Kalau |r| < 1, jumlahnya berhenti di a / (1 − r).'],['64 + 48 + 36 + … = 64 / (¼) = 256.','Tinggi pohon maksimum 150 + 256 = 406.'],undefined,'takhingga'],
['Pola gambar mengecil',['Sisi dibagi 2 berarti **luas dibagi 4**. Jadi rasio deret luas adalah ¼, bukan ½.'],['Segitiga luas 800, 200, 50, …','Total = 800 / (1 − ¼) = 3.200/3 m².']],
['Strategi pilihan ganda',['Masukkan n = 1 dan n = 2 ke tiap opsi rumus. Opsi yang tidak cocok langsung coret.'],['2^(8n−8): n=1 → 1, n=2 → 256. Cocok.']]
]);

D('pm3',[
['Sebangun = foto yang diperbesar',['Bentuk sama, ukuran beda. Semua sisi dikali **angka yang sama** (k). Sudutnya tidak berubah.'],['Sisi 3-4-5 dikali 2 → 6-8-10.']],
['Lampu dan bayangan',['Cahaya berjalan lurus. Lampu, ujung benda, dan ujung bayangan ada di **satu garis**, membentuk dua segitiga sebangun.','Gambar tampak samping, tandai tinggi lampu dan tinggi benda.'],['Lampu 4 m, anak 1 m, jarak 3 m.','1/4 = b/(3 + b) → b = 1 m.'],undefined,'bayangan'],
['Luas ikut kuadrat',['Sisi jadi 2 kali → luas jadi **4 kali** (2 kali panjang × 2 kali lebar).'],['Sisi 1 : 5/3 → luas 1 : 25/9.','0,5 × 25/9 = 25/18 m².'],'Volume ikut pangkat tiga.'],
['Trapesium dengan diagonal',['Dua diagonal membentuk "jam pasir": segitiga atas dan bawah **sebangun** dengan k = alas bawah : alas atas.'],['AB = 14, CD = 8 → k = 7/4.','Luas 49 : 16.']],
['Volume dan debit',['Debit = banyaknya air tiap menit. Waktu = isi yang dibutuhkan ÷ debit. **Samakan satuan** ke liter.'],['Tabung r = 1,4 m, t = 4 m: 24.640 L.','80% = 19.712 L. ÷ 500 = 39,4 menit.']],
['Kaleng paling hemat',['Untuk isi yang sama, tabung paling irit bahan kalau **tinggi = diameter**.'],['V = π r² (2r) = 2πr³.','r = ∛(V / 2π).']]
]);

D('pm4',[
['Baca grafik pelan-pelan',['Cek **judul, sumbu, satuan, dan warna** dulu. Baru cari angkanya.'],['Garis biru pasokan, merah terjual, satuan kuintal.']],
['Stok itu seperti celengan',['Uang kemarin **tidak hilang**. Stok hari ini = sisa kemarin + masuk − keluar.','Buat tabel kecil hari per hari.'],['Masuk 8,14,9; keluar 4,12,8.','Stok: 4, 6, 7.'],'Jangan cuma melihat selisih hari itu.','stok'],
['Pie chart',['Seluruh lingkaran = 100%. Ubah dulu jadi kg atau ton: persen × total.','Dua pie chart (jenis dan tempat buang) punya **total yang sama**. Kalau soal tidak bilang lain, anggap tiap jenis dibagi dengan proporsi yang sama.'],['200 kg, plastik 25% = 50 kg.','Daur ulang 50% → plastik didaur ulang 25 kg.','Target 60% = 30 kg → tambah 5 kg.'],undefined,'persen'],
['Proporsi baru',['Kalau satu bagian naik dan totalnya juga naik: hitung bagian baru dan total baru, **baru dibagi**.'],['15% dari 100 naik 18% → 17,7. Total naik 8% → 108.','17,7/108 = 16,4%.']]
]);

D('pm5',[
['Terjemahkan struk belanja',['Tiap paket = satu persamaan. Pakai huruf depan benda.'],['2 kayu + 3 tembok + 1 besi = 318 → 2k + 3t + b = 318.']],
['Kurangkan dua struk',['Kalau dua paket **hampir sama**, selisih harganya adalah harga barang yang beda.'],['3a+2s+i = 440 dan 2a+2s+i = 350.','Bedanya 1 abon ayam = 90.']],
['Jumlahkan sampai rata',['Kalau yang ditanya "satu dari tiap barang", coba jumlahkan sampai koefisiennya sama, lalu bagi.'],['(2k+3t+b) + (k+2b) = 3k+3t+3b = 420.','k+t+b = 140.']],
['Belanja sebanyak mungkin',['Penuhi syarat wajib dulu, lalu beli yang **paling murah** sebanyaknya. Cek apakah sisa uang bisa ditukar supaya tidak terbuang.'],['Rp500 ribu, ayam 90, sapi 60, minimal 1 ayam.','1 ayam + 6 sapi = 450 → 7 kg.']]
]);

D('pm6',[
['Diskon, DP, dan utang',['**Diskon** memotong harga. **DP** uang yang dibayar di depan. Sisanya **utang pokok**.'],['10 juta diskon 20% = 8 juta.','DP 1 juta → utang 7 juta.'],undefined,'persen'],
['Bunga tunggal',['Bunga dihitung **hanya dari utang awal**, sama besar tiap bulan. 6% per tahun = 0,5% per bulan.'],['7 juta × 0,5% = 35 ribu per bulan.','20 bulan = 700 ribu. Cicilan (7.700.000 ÷ 20) = 385 ribu.'],'"Per tahun" harus diubah sesuai lama cicilan.'],
['Kecepatan itu "km tiap jam"',['60 km/jam artinya tiap 1 jam bertambah 60 km. **Jarak = kecepatan × waktu**.'],['90 km/jam selama 2,5 jam = 225 km.']],
['Susul-menyusul',['Saat tersusul, **posisinya sama**, jadi jaraknya sama. Yang berangkat duluan punya waktu lebih lama.','Cara cepat: jarak keunggulan ÷ selisih kecepatan.'],['X 50 km/jam duluan 2 jam = unggul 100 km.','Y 90 km/jam: selisih 40 → 2,5 jam.'],undefined,'susul']
]);
