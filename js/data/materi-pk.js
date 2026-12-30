/* ============================================================
   MATERI PENGETAHUAN KUANTITATIF (PK)  —  aman diedit
   Format sama dengan materi-pm.js
   ============================================================ */
window.MATERI = window.MATERI || [];
MATERI.push(
{ id:'pk1', jalur:'PK', judul:'Keterbagian & Sisa', ikon:'🔢', warna:'biru',
  ringkas:'Pabrik digit: tebak angka hilang biar lampunya hijau.',
  poin:['**Habis dibagi 3 / 9:** jumlah semua digit kelipatan 3 / 9.','**4:** dua digit terakhir. **8:** tiga digit terakhir.','**2:** digit akhir genap. **5:** digit akhir 0 atau 5.','**Pembagian bersisa:** sisa tidak boleh negatif dan harus lebih kecil dari pembagi.','**Prima:** hanya habis dibagi 1 dan dirinya. 2 satu-satunya prima genap.'],
  rumus:['n = p × h + s,  0 ≤ s < p','banyak suku = (akhir − awal)/beda + 1'],
  trik:'Sisa selalu "kurang sekian" dari pembagi? Pakai KPK lalu kurangi sekian.',
  contoh:[
    {src:'PK 2025',s:'Bilangan 1415a161 habis dibagi 9. Nilai a?',l:['1+4+1+5+a+1+6+1 = 19 + a.','Harus 27 → a = 8.'],a:'8'},
    {src:'PK 2026',s:'28 dibagi n bersisa 1. Jumlah semua n yang mungkin?',l:['28 − 1 = 27 = n × h.','n faktor 27 dan n > 1: 3, 9, 27.','Jumlahnya 39.'],a:'39'},
    {src:'PK 2026',s:'Banyak dan jumlah bilangan dua digit yang bersisa 3 jika dibagi 7?',l:['10, 17, …, 94.','Banyak = (94 − 10)/7 + 1 = 13.','Jumlah = 13/2 × (10 + 94) = 676.'],a:'13 bilangan, jumlah 676'},
    {src:'PK 2026',s:'Sisa 2¹⁸ + 2⁴ dibagi 2⁷?',l:['2¹⁸ habis dibagi 2⁷.','2⁴ = 16 < 128, jadi itulah sisanya.'],a:'16'},
    {src:'PK 2026',s:'P = banyak bilangan ganjil antara 30 dan 60 yang bersisa 1 atau 2 jika dibagi 4. Q = 8. Bandingkan.',l:['Ganjil tak mungkin bersisa 2 (itu genap).','33, 37, …, 57 → 7 bilangan.'],a:'P < Q'},
    {src:'PK 2026',s:'Banyak bilangan genap positif < 30 yang bersisa 2 atau 3 jika dibagi 5?',l:['Sisa 2 & genap: 2, 12, 22.','Sisa 3 & genap: 8, 18, 28.'],a:'6'},
    {src:'PK 2026',s:'n : 2 hasil a sisa 1; n : 3 hasil b sisa 2. Hubungan a dan b?',l:['2a + 1 = 3b + 2.','2a − 3b = 1.'],a:'2a − 3b = 1'}
  ],
  kuis:[
    {t:'315b201 habis dibagi 3. Nilai b yang TIDAK mungkin?',o:['4','0','3','6'],p:'Jumlah digit 12 + b, jadi b harus kelipatan 3.'},
    {t:'m dibagi 6 sisa 4, dibagi 8 sisa 6. Sisa m dibagi 24?',o:['22','10','14','20'],p:'Keduanya "kurang 2": m = 24k − 2.'},
    {t:'Sisa 100 dibagi 7?',o:['2','3','4','1'],p:'7 × 14 = 98.'}
  ]},

{ id:'pk2', jalur:'PK', judul:'Faktor, FPB & KPK', ikon:'🌳', warna:'mint',
  ringkas:'Pecah angka jadi pohon prima.',
  poin:['**Faktorisasi prima:** 12 = 2² × 3.','**FPB:** prima yang sama, pangkat **terkecil**.','**KPK:** semua prima, pangkat **terbesar**.','Agar ∛X bulat, semua pangkat primanya kelipatan 3.'],
  rumus:['N = pᵃqᵇrᶜ → faktor = (a+1)(b+1)(c+1)','a² − b² = (a−b)(a+b)','a² + a = a(a+1)'],
  trik:'Angka besar jangan dikalikan dulu. Faktorkan bentuknya.',
  contoh:[
    {src:'PK 2025',s:'A = 49² + 49, B = 12² − 2². FPB-nya? Apakah 10, 14, 35 faktor persekutuan?',l:['A = 49 × 50 = 2 × 5² × 7².','B = 10 × 14 = 2² × 5 × 7.','FPB = 2 × 5 × 7 = 70.','10, 14, 35 membagi 70.'],a:'70, ketiganya faktor persekutuan'},
    {src:'PK 2026',s:'abcd = 2090 dengan a,b,c,d prima berbeda. a+b+c+d?',l:['2090 = 2 × 5 × 11 × 19.'],a:'37'},
    {src:'PK 2026',s:'uvw = 182, prima berbeda. u+v+w?',l:['182 = 2 × 7 × 13.'],a:'22'},
    {src:'PK 2026',s:'∛(25 × 49 × p) = q, p dan q bulat positif. p + q terkecil?',l:['5² × 7² × p harus kubik.','p = 35, q = 35.'],a:'70'},
    {src:'PK 2026',s:'a = 25² − 5, b = 45 × 35. P = FPB(a,b), Q = banyak faktor 45.',l:['a = 620 = 2² × 5 × 31.','b = 3² × 5² × 7.','P = 5. Q = 3 × 2 = 6.'],a:'P < Q'}
  ],
  kuis:[
    {t:'FPB dari 36 dan 60?',o:['12','6','180','18'],p:'2² × 3.'},
    {t:'Banyak faktor positif dari 72?',o:['12','6','10','8'],p:'72 = 2³ × 3² → 4 × 3.'},
    {t:'k terkecil agar 180k jadi pangkat 6 sempurna?',o:['2⁴ × 3⁴ × 5⁵','2² × 3² × 5⁴','2⁴ × 3² × 5⁵','2³ × 3⁴ × 5⁵'],p:'180 = 2²·3²·5. Genapkan tiap pangkat jadi 6.'}
  ]},

{ id:'pk3', jalur:'PK', judul:'Eksponen & Akar', ikon:'⚡', warna:'kuning',
  ringkas:'Jadi detektif: temukan baris yang salah.',
  poin:['Basis sama dikali: **pangkat dijumlah**. Dibagi: **dikurang**.','(aᵐ)ⁿ = aᵐⁿ.','√(a²ⁿ) = aⁿ: pangkat **dibagi 2**, bukan dibagi 4.','Soal "baris mana yang salah": kerjakan sendiri baris per baris.'],
  rumus:['aᵐ × aⁿ = aᵐ⁺ⁿ','aᵐ ÷ aⁿ = aᵐ⁻ⁿ','aⁿ × bⁿ = (ab)ⁿ'],
  trik:'Pangkat raksasa (2026) hampir pasti saling coret. Jangan dihitung!',
  contoh:[
    {src:'PK 2025',s:'4 ÷ (1/2) = √t. Nilai t?',l:['4 × 2 = 8.','t = 8² = 64.'],a:'64'},
    {src:'PK 2026',s:'Buktikan (3¹⁰ × 10¹²) ÷ (√(16⁶) × 15¹⁰) = 25. Siswa menulis √(16⁶) = 4³. Benarkah?',l:['√(16⁶) = √(2²⁴) = 2¹².','Jadi 4³ = 2⁶ salah.','Yang benar: 2¹²·3¹⁰·5¹² ÷ (2¹²·3¹⁰·5¹⁰) = 5².'],a:'Salah di baris (2); hasilnya memang 25'},
    {src:'PK 2026',s:'(5²⁰²⁶ × 14²⁰²⁶) ÷ (√49 × 70²⁰²⁵)',l:['Atas = 70²⁰²⁶.','Bawah = 7 × 70²⁰²⁵.','70 ÷ 7 = 10.'],a:'10'},
    {src:'PK 2026',s:'b negatif. Apakah b³ terkecil di antara b, b³, ∛b? (1) −1 < b < 0. (2) −2 < b < −1/9.',l:['Untuk −1<b<0 urutannya ∛b < b < b³ → jawabannya pasti TIDAK, jadi cukup.','Pernyataan (2) melewati −1: kadang ya, kadang tidak.'],a:'(1) saja cukup'}
  ],
  kuis:[
    {t:'x = 3²⁰²⁵ + 3²⁰²⁵ + 3²⁰²⁵. √x = ?',o:['3¹⁰¹³','3²⁰²⁵','9¹⁰¹³','3¹⁰¹²'],p:'x = 3²⁰²⁶.'},
    {t:'2⁵ × 4³ = 2ⁿ. n = ?',o:['11','8','15','30'],p:'4³ = 2⁶.'},
    {t:'√(5⁸) = ?',o:['5⁴','5²','5⁶','25'],p:'Pangkat dibagi 2.'}
  ]},

{ id:'pk4', jalur:'PK', judul:'Operasi Simbol', ikon:'🧩', warna:'ungu',
  ringkas:'Seret operator ke grid sampai semua baris bersinar.',
  poin:['**Simbol buatan:** ganti huruf sesuai posisinya, jangan tertukar.','**Operator misterius:** coba dengan persamaan yang angkanya lengkap.','Prioritas: kali dan bagi dulu, baru tambah dan kurang.'],
  rumus:['a ♣ b = aturan soal → substitusi','( ) → × ÷ → + −'],
  trik:'Kerjakan kurung terdalam dulu, tulis hasilnya besar-besar.',
  contoh:[
    {src:'PK 2025',s:'Didefinisikan <(x,t,b)/(u,c,y)> = (u×c×x) − ((t×u) − u)×(b − y). a prima terkecil. P = <(2,3,4)/(a,5,1)>, Q = 375 ÷ 25. Bandingkan.',l:['a = 2.','u×c×x = 20.','(6−2)(4−1) = 12.','P = 8, Q = 15.'],a:'P < Q'},
    {src:'PK 2026',s:'12÷P = 4, 12+6 = Q, Q#21 = −3, 4#7 = −3. Q#P = ?',l:['P = 3, Q = 18.','# adalah pengurangan.'],a:'15'},
    {src:'PK 2026',s:'6÷P = 2, 6+2 = Q, Q#9 = −1, 2#3 = −1. Q#P?',l:['P = 3, Q = 8, # = −.'],a:'5'},
    {src:'PK 2026',s:'(4 □ 3) Δ 2 = 10. Hitung (6 □ 2) Δ 5.',l:['4 × 3 − 2 = 10, jadi □ = ×, Δ = −.','6 × 2 − 5 = 7.'],a:'7'}
  ],
  kuis:[
    {t:'a⊙b = ab + a − b. P = 3⊙(2⊙1), Q = (3⊙2)⊙1.',o:['P < Q','P > Q','P = Q','P = 2Q'],p:'P = 3⊙3 = 9, Q = 7⊙1 = 13.'},
    {t:'a ♣ b = 2a − b + 3. Nilai 5 ♣ 4?',o:['9','10','6','17'],p:'10 − 4 + 3.'},
    {t:'8 # 2 = 4 dan 15 # 3 = 5. Operator # adalah…',o:['÷','×','−','+'],p:'8÷2 = 4.'}
  ]},

{ id:'pk5', jalur:'PK', judul:'Fungsi & Komposisi', ikon:'🏭', warna:'koral',
  ringkas:'Mesin conveyor: masukkan angka, lihat jalur mana yang menyala.',
  poin:['**Fungsi itu mesin:** masuk x, keluar f(x).','**Bercabang:** cek dulu syarat x, baru pilih rumus.','**Komposisi:** kerjakan dari **dalam ke luar**.','**Invers:** f⁻¹(k) = cari x yang membuat f(x) = k.','Untuk f(b+1), ganti **semua** x dengan (b+1).'],
  rumus:['(f∘g)(x) = f(g(x))','f(a) = b ⇔ f⁻¹(b) = a'],
  trik:'Mencari f⁻¹(10)? Tidak perlu rumus invers. Selesaikan f(x) = 10.',
  contoh:[
    {src:'PK 2025',s:'[x] = x² + 5 jika x<0; 2x − 1 jika x≥0. Nilai [1 − [2]]?',l:['[2] = 3.','[1 − 3] = [−2].','(−2)² + 5 = 9.'],a:'9'},
    {src:'PK 2025',s:'f(x) = x² − 3x. f(f(f(2)))/f(f(2)) − f(2)?',l:['f(2) = −2.','f(−2) = 10.','f(10) = 70.','70/10 − (−2) = 9.'],a:'9'},
    {src:'PK 2025',s:'3^(x−1) < f(x) < 3x² + 1 untuk x ≤ 4. Nilai yang TIDAK mungkin untuk f(3): (1) 7, (2) 12, (3) 9, (4) 24?',l:['Masukkan x = 3: 9 < f(3) < 28.','7 di bawah 9, tidak mungkin.','9 tepat di ujung, padahal tandanya <, jadi tidak mungkin juga.'],a:'(1) dan (3)'},
    {src:'PK 2026',s:'g(x) = x² + bx, g(b+1) = g(b) + g(1) + 4. b?',l:['2b² + 3b + 1 = 2b² + b + 5.','b = 2.'],a:'2'},
    {src:'PK 2026',s:'f(x) = x+5, g(x) = x²+1 (x≥0). g⁻¹(f(5))?',l:['f(5) = 10.','k² + 1 = 10 → k = 3.'],a:'3'},
    {src:'PK 2026',s:'f(x) = 2x−3, g(x) = 4x. (f⁻¹∘g⁻¹)(4)?',l:['g⁻¹(4) = 1.','f⁻¹(1) = 2.'],a:'2'}
  ],
  kuis:[
    {t:'f(x)=3x−1, g(x)=x²−2. f(g(3)) − g(f(2)) = ?',o:['−3','−7','23','5'],p:'f(7)=20, g(5)=23.'},
    {t:'f(x) = 2x + 6. f⁻¹(10) = ?',o:['2','26','8','−2'],p:'2x + 6 = 10.'},
    {t:'h(x) = x² jika x<0, x+4 jika x≥0. h(h(−3)) = ?',o:['13','81','1','5'],p:'h(−3)=9, h(9)=13.'}
  ]},

{ id:'pk6', jalur:'PK', judul:'Garis & Fungsi Kuadrat', ikon:'🎯', warna:'biru',
  ringkas:'Arena Koordinat: bidik musuh pakai persamaanmu sendiri.',
  poin:['**Gradien** = seberapa miring: naik dibagi maju.','**Sejajar:** gradien sama. **Tegak lurus:** hasil kali gradien −1.','Titik (a,b) di grafik artinya f(a) = b.','**Parabola simetris:** dua x dengan y sama mengapit sumbu simetri.','**Diskriminan** menentukan banyak titik potong.'],
  rumus:['m = (y₂ − y₁)/(x₂ − x₁)','y − y₁ = m(x − x₁)','m₁ × m₂ = −1','xp = (x₁ + x₂)/2','D = b² − 4ac'],
  trik:'Mau garis lewat dua titik? Cari m dulu, lalu c = y − mx dari salah satu titik.',
  contoh:[
    {src:'PK 2025',s:'f(x) = x² − rx + 33 lewat (2,17). r?',l:['17 = 4 − 2r + 33.','r = 10.'],a:'10'},
    {src:'PK 2025',s:'f = 2x² − x − 1 dan g = x² − 3x + 7 berpotongan di K(a,b), L(c,d), b > d. Garis ⟂ KL lewat (1,1) adalah y = px + q. p + q?',l:['x² + 2x − 8 = 0 → x = −4, 2.','K(−4,35), L(2,5).','m KL = −5 → p = 1/5.','q = 4/5.'],a:'1'},
    {src:'PK 2025',s:'f = 2x² + bx, g = x² − d, dengan b dan d bilangan ASLI. Adakah r real dengan f(r) = g(r)? (1) b − 5d = 0. (2) b > d + 1.',l:['x² + bx + d = 0 → perlu D = b² − 4d ≥ 0.','(1): b = 5d, D = 25d² − 4d. Karena d ≥ 1, D positif. Cukup.','(2): b ≥ d + 2, D ≥ (d + 2)² − 4d = d² + 4 > 0. Cukup.'],a:'Masing-masing pernyataan cukup (D)',cat:'Kata "bilangan asli" penting. Tanpa syarat itu, d = 0 atau negatif akan mengubah jawaban.'},
    {src:'PK 2026',s:'g(x) = x² − qx + 11 lewat (1,6), (p,3), (p+3,6). Cari q, p, puncak.',l:['q = 6.','Sumbu simetri x = 3.','(1 + p + 3)/2 = 3 → p = 2.','g(3) = 2.'],a:'q=6, p=2, puncak (3,2)'},
    {src:'PK 2026',s:'f(x) = −x² + 2x + b lewat (2,−35), (a,−83), (a−3,−50). a?',l:['b = −35.','a² − 2a − 48 = 0 → a = 8 atau −6.','Hanya a = 8 cocok dengan titik ketiga.'],a:'8'}
  ],
  kuis:[
    {t:'Gradien garis lewat (1,2) dan (4,11)?',o:['3','9','1/3','−3'],p:'9/3.'},
    {t:'y = 2x + k menyinggung y = x² − 4x + 12. k = ?',o:['3','5','−3','0'],p:'D = 36 − 4(12 − k) = 0.'},
    {t:'Garis tegak lurus y = 4x − 1 bergradien…',o:['−1/4','4','1/4','−4'],p:'m₁m₂ = −1.'},
    {t:'x² − px + q memotong sumbu-x di dua titik? (1) p² − 4q > 0. (2) q < 0.',o:['Masing-masing cukup','(1) saja','(2) saja','Tidak cukup'],p:'(2): −4q positif sehingga D > 0.'}
  ]},

{ id:'pk7', jalur:'PK', judul:'SPLTV & Rasio', ikon:'⚖️', warna:'oranye',
  ringkas:'Seimbangkan timbangan sampai kotak misterinya ketahuan.',
  poin:['Jadikan bentuk yang berulang sebagai **satu blok**, misal U = 2d + 5e.','x² ≥ 0 selalu. Jadi K − (x² + y²) paling besar K.','Rasio x/y = k → tulis x = ky lalu substitusi.'],
  rumus:['x² + y² ≥ 0','x/y = k ⇒ x = ky'],
  trik:'Lihat yang ditanya, bukan variabelnya satu-satu.',
  contoh:[
    {src:'PK 2025',s:'4d+10e−f = −12; 2d+5e = −4; 2d+5e+2f = 4. P = 16 − (x² + y²), Q = 17.',l:['f = 4.','P maksimum 16.'],a:'Q lebih besar dari P'},
    {src:'PK 2026',s:'a² = 9/b dan ab = 3. a?',l:['b = 3/a → a² = 3a.','a ≠ 0, jadi a = 3.'],a:'3'},
    {src:'PK 2026',s:'x/y = 2, xy = 8, x,y > 0. 2x + 3y?',l:['x = 2y → y = 2, x = 4.'],a:'14'}
  ],
  kuis:[
    {t:'3a+2b+c = 18, a+b = 5. 2a+b+c = ?',o:['13','12','10','8'],p:'Kurangkan kedua persamaan.'},
    {t:'P = 25 − (a−3)² − (b+1)², Q = 26.',o:['P < Q','P > Q','P = Q','Tidak dapat ditentukan'],p:'P paling besar 25.'},
    {t:'x/y = 3 dan x + y = 20. x = ?',o:['15','5','12','17'],p:'4y = 20.'}
  ]},

{ id:'pk8', jalur:'PK', judul:'Trigonometri Dasar', ikon:'📐', warna:'ungu',
  ringkas:'Tarik segitiganya, lihat sin cos tan berubah.',
  poin:['**SinDeMi:** sin = depan/miring.','**CosSaMi:** cos = samping/miring.','**TanDeSa:** tan = depan/samping.','Sudut berkomplemen (jumlah 90°): sin yang satu = cos yang lain.'],
  rumus:['depan² + samping² = miring²','sin(90°−α) = cos α','tan(90°−α) = 1/tan α'],
  trik:'Diberi satu perbandingan? Gambar segitiganya, cari sisi ketiga dengan Pythagoras.',
  contoh:[{src:'PK 2025',s:'α lancip, cos α = 3/4. Mana yang benar: (1) sin α = 4/5 (2) tan α = √7/3 (3) sin(90°−α) = √7/4 (4) tan(90°−α) = 3/√7',l:['Samping 3, miring 4, depan √7.','(1) salah, (2) benar.','(3) salah: sin(90°−α) = 3/4.','(4) benar.'],a:'Hanya (2) dan (4)'}],
  kuis:[
    {t:'Siku-siku di E, tan D = 5/12. sin F = ?',o:['12/13','5/13','5/12','13/12'],p:'F melihat sisi 12, miring 13.'},
    {t:'sin α = 3/5 (lancip). cos α = ?',o:['4/5','3/4','5/4','2/5'],p:'Tripel 3-4-5.'},
    {t:'sin 30° = cos …',o:['60°','30°','45°','90°'],p:'Komplemen.'}
  ]},

{ id:'pk9', jalur:'PK', judul:'Bangun Datar & Koordinat', ikon:'🔺', warna:'mint',
  ringkas:'Geser titik E dan buktikan kenapa jawabannya "tidak bisa ditentukan".',
  poin:['Dua titik dengan y sama → garis mendatar. Jarak titik ke garis = selisih y.','Titik "di mana saja pada ruas garis" → nilai bisa berubah-ubah → sering jawabannya D.','Hitung persegi di kisi per ukuran: 1×1, 2×2, …'],
  rumus:['t sama sisi = ½s√3','L sama sisi = ¼s²√3','jarak = |y₁ − y₂|'],
  trik:'Soal P vs Q dengan titik bebas: coba taruh titiknya di dua ujung.',
  contoh:[
    {src:'PK 2025',s:'K(2,3), L(8,3), M(6,8). Jarak M ke garis KL?',l:['KL mendatar di y = 3.','8 − 3 = 5.'],a:'5'},
    {src:'PK 2025',s:'ABC sama sisi (4), D tengah AB, E di ruas CD. P = luas ABE / luas ABC, Q = 1/3.',l:['P = DE/CD, bisa dari 0 sampai 1.'],a:'Tidak dapat ditentukan'},
    {src:'PK 2025',g:'KISI25',s:'Perhatikan gambar. Banyak semua persegi?',l:['Cek ruas yang hilang: di kiri tengah, dua kotak menyatu jadi satu persegi panjang.','1×1: ada 8.','2×2: ada 4.','Total 8 + 4 = 12.'],a:'12'}
  ],
  kuis:[
    {t:'P(1,2), Q(7,2), R(9,6) pada jajargenjang PQRS. Luasnya?',o:['24','18','32','36'],p:'alas 6 × tinggi 4.'},
    {t:'Luas segitiga sama sisi bersisi 6?',o:['9√3','18√3','6√3','36√3'],p:'¼ × 36 × √3.'},
    {t:'Banyak semua persegi pada kisi 2×2?',o:['5','4','6','9'],p:'4 kecil + 1 besar.'}
  ]},

{ id:'pk10', jalur:'PK', judul:'Lingkaran & Juring', ikon:'🍕', warna:'koral',
  ringkas:'Potong pizza: sudut, busur, dan luas juring.',
  poin:['Juring, busur, dan sudut pusat **sebanding** terhadap lingkaran penuh.','Sudut keliling = ½ sudut pusat (busur sama).'],
  rumus:['K = 2πr','L = πr²','∠/360° = busur/K = juring/L','∠keliling = ½ ∠pusat'],
  trik:'Cari r dulu. Setelah itu semuanya tinggal perbandingan.',
  contoh:[
    {src:'PK 2026',s:'Keliling 8π, luas juring AOB 2π. Cek r=4, L=16π, ∠=45°, busur=π.',l:['r = 4, L = 16π.','2π/16π = 1/8 → 45°.','busur = 1/8 × 8π = π.'],a:'Keempatnya benar'},
    {src:'PK 2026',s:'Luas 9π, busur AB = π. Luas juring?',l:['r = 3, K = 6π.','1/6 bagian.','1/6 × 9π.'],a:'1,5π'},
    {src:'PK 2026',s:'110° < ∠AOB < 150°, C di busur mayor, ∠ACB = x. P = x, Q = 35°.',l:['x = ½∠AOB → 55° < x < 75°.'],a:'P > Q'}
  ],
  kuis:[
    {t:'Juring bersudut 72° luasnya 20π. Keliling lingkaran?',o:['20π','10π','40π','100π'],p:'L = 100π, r = 10.'},
    {t:'Sudut pusat 100°. Sudut keliling pada busur sama?',o:['50°','100°','200°','80°'],p:'Setengahnya.'},
    {t:'r = 6, sudut pusat 60°. Panjang busur?',o:['2π','6π','π','12π'],p:'1/6 × 12π.'}
  ]},

{ id:'pk11', jalur:'PK', judul:'Bangun Ruang', ikon:'🧊', warna:'kuning',
  ringkas:'Putar kubus 3D dan ukur jarak di dalamnya.',
  poin:['Taruh A di (0,0,0): AB sumbu x, AD sumbu y, AE sumbu z.','Titik pembagi ruas tinggal dirata-rata berbobot.','**Antiprisma segiempat:** 10 sisi, 16 rusuk, 8 titik sudut, sisi tegaknya segitiga.'],
  rumus:['jarak = √(Δx² + Δy² + Δz²)','K = (m·G + n·A)/(m+n)'],
  trik:'Dimensi tiga membingungkan? Jadikan koordinat, tinggal hitung.',
  contoh:[
    {src:'PK 2026',s:'Kubus rusuk 4. L tengah EH, K di AG dengan AK:KG = 1:3. KL?',l:['K(1,1,1), L(0,2,4).','√(1+1+9).'],a:'√11'},
    {src:'PK 2026',s:'Antiprisma segiempat: (1) 10 sisi (2) 16 rusuk (3) 8 titik sudut (4) sisi tegak persegi panjang.',l:['Sisi tegaknya 8 segitiga, jadi (4) salah.'],a:'(1), (2), (3) benar'}
  ],
  kuis:[
    {t:'Kubus rusuk 6, M tengah BC. Jarak M ke H?',o:['9','6','8','3√5'],p:'√(36+9+36).'},
    {t:'P = luas permukaan kubus rusuk r, Q = volumenya.',o:['Tidak dapat ditentukan','P > Q','P < Q','P = Q'],p:'Tergantung r (sama saat r = 6).'},
    {t:'Diagonal ruang kubus rusuk 2?',o:['2√3','2√2','4','√6'],p:'r√3.'}
  ]},

{ id:'pk12', jalur:'PK', judul:'Barisan & Paritas', ikon:'🐸', warna:'mint',
  ringkas:'Katak lompat: tebak ganjil-genap dan tanda sukunya.',
  poin:['Beda **ganjil** → suku bergantian ganjil dan genap.','Jumlah dua suku berurutan jadi selalu ganjil.','Rasio **negatif** → tanda selang-seling.','Suku ganjil (U1, U3, …) setanda dengan a.'],
  rumus:['Un = a + (n−1)b','Un = a·r^(n−1)','Um/Un = r^(m−n)'],
  trik:'Pernyataan yang selalu benar untuk a apa pun = tidak memberi info apa-apa.',
  contoh:[
    {src:'PK 2025',s:'Aritmetika (suku bulat) b = −3. Apakah a₂₀₂₅ genap? (1) a₁+a₂ ganjil (2) a₂+a₃ ganjil',l:['a₂₀₂₅ = a₁ − 6072, paritasnya sama dengan a₁.','a₁+a₂ = 2a₁−3 selalu ganjil, tidak memberi info.','Begitu juga (2).'],a:'E (tidak cukup)'},
    {src:'PK 2026',s:'Geometri U5 = −2, U8 = 16. Mana benar: r = −2; a positif; U2 negatif; U15 positif.',l:['r³ = −8 → r = −2.','a = −1/8, U2 = 1/4, U15 negatif.'],a:'Hanya r = −2'},
    {src:'PK 2026',s:'r = −3, U5 = 1. Cek: a positif; U4 negatif; U2 = −1/27; suku genap negatif.',l:['a = 1/81.','U4 = −1/3, U2 = −1/27.'],a:'Semua benar'}
  ],
  kuis:[
    {t:'U3 = 12, U6 = −96 (geometri). U8 = ?',o:['−384','384','−192','768'],p:'r = −2, U8 = U6·r².'},
    {t:'a = 4, b = 3. Paritas U10?',o:['Ganjil','Genap','Tidak bisa ditentukan','Nol'],p:'U10 = 4 + 27 = 31.'},
    {t:'r < 0 dan a > 0. Tanda U8?',o:['Negatif','Positif','Nol','Tidak tentu'],p:'Pangkat 7 ganjil.'}
  ]},

{ id:'pk13', jalur:'PK', judul:'Kombinatorika & Peluang', ikon:'🧑‍🤝‍🧑', warna:'ungu',
  ringkas:'Susun antrean: ikat yang harus nempel, sisipkan yang musuhan.',
  poin:['**Trik ikat** untuk yang harus berdampingan.','**Trik celah** untuk yang tidak boleh berdampingan.','Filling slots: kerjakan posisi paling ketat dulu.','Digit berbeda → pilihan berkurang satu-satu.'],
  rumus:['ikat: (elemen)! × (isi ikatan)!','celah: k! × P(k+1, m)','P(A) = n(A)/n(S)'],
  trik:'Peluang "genap" dari perkalian: hitung komplemennya (ganjil) saja.',
  contoh:[
    {src:'PK 2026',s:'Angka 1–7, 7 digit berbeda, semua genap berdampingan?',l:['5! × 3!.'],a:'720'},
    {src:'PK 2026',s:'Angka 1,2,3,4,5,7; genap tidak berdampingan?',l:['4! = 24.','5 celah: P(5,2) = 20.'],a:'480'},
    {src:'PK 2026',s:'Angka 1–6; genap tidak berdampingan?',l:['3! × P(4,3) = 6 × 24.'],a:'144'},
    {src:'PK 2026',s:'Banyak bilangan antara 30.000 dan 40.000 berdigit beda?',l:['1 × 9 × 8 × 7 × 6.'],a:'3.024'},
    {src:'PK 2026',s:'Bilangan antara 10.000–20.000, kelipatan 5, digit beda, d1+d3+d5 = 9?',l:['d1 = 1, d3 + d5 = 8.','d5 = 0: 7×6. d5 = 5: 7×6.'],a:'84'},
    {src:'PK 2026',s:'Dua digit dari {1,3,5,7,9} boleh berulang. Peluang puluhan < satuan?',l:['C(5,2)=10 dari 25.'],a:'2/5'}
  ],
  kuis:[
    {t:'Susunan huruf CERDAS, vokal tidak berdampingan?',o:['480','240','720','600'],p:'4! × P(5,2).'},
    {t:'Ratusan ganjil berdigit beda dari 2,3,4,5,7,8?',o:['60','40','120','90'],p:'Satuan 3 × ratusan 5 × puluhan 4.'},
    {t:'Ambil 2 angka berbeda dari 1–5. Peluang hasil kalinya genap?',o:['7/10','3/10','1/2','2/5'],p:'1 − C(3,2)/C(5,2).'}
  ]},

{ id:'pk14', jalur:'PK', judul:'Statistika Dasar', ikon:'📍', warna:'oranye',
  ringkas:'Geser titik data, pantau mean, median, modus.',
  poin:['**Median:** urutkan dulu, baru ambil tengahnya.','**Modus:** paling sering muncul.','**Jangkauan:** terbesar − terkecil.'],
  rumus:['x̄ = Σx / n','jangkauan = maks − min'],
  trik:'Diketahui rata-rata? Langsung tulis jumlah total = rata-rata × n.',
  contoh:[
    {src:'PK 2025',s:'Data 2, 4, 8, 3, 6, 5, 7, 8, 4 diurutkan dari besar ke kecil. u = data ke-3 dan t = data ke-8. Nilai 2u − t?',l:['Urut: 8, 8, 7, 6, 5, 4, 4, 3, 2.','u = 7, t = 3.','14 − 3 = 11.'],a:'11'},
    {src:'PK 2025',s:'1, 4, 7, 3, b, 8 rata-rata 5⅓. Jangkauan?',l:['23 + b = 32 → b = 9.','9 − 1 = 8.'],a:'8'},
    {src:'PK 2026',s:'4, 6, 7, 7, 9, 11, x rata-rata 8. Cek x=12, median 7, modus 7, jangkauan 8.',l:['x = 56 − 44 = 12.'],a:'Semua benar'}
  ],
  kuis:[
    {t:'Median dari 9, 2, 7, 4, 5?',o:['5','7','4','5,4'],p:'Urut: 2,4,5,7,9.'},
    {t:'a, 3, 4, 7, c terurut naik, rata-rata 4,6, modus tunggal 7. a + c = ?',o:['9','11','8','10'],p:'c = 7, total 23, a = 2.'},
    {t:'Jangkauan 12, 5, 9, 20?',o:['15','8','12','20'],p:'20 − 5.'}
  ]}
);
MATERI.push(
{ id:'pk15', jalur:'PK', judul:'Persen, Perbandingan & Soal Cerita', ikon:'💸', warna:'mint',
  ringkas:'Naik-turun harga, gaji, anggaran, dan bagi-bagi perbandingan.',
  poin:['**Persen:** bagian dari 100.','**Naik a%:** kali (1 + a/100). **Turun a%:** kali (1 − a/100).','**Perbandingan:** cari nilai satu "kotak" dulu.'],
  rumus:['akhir = awal × (1 ± p%)','untung% = (jual − modal) / modal × 100%','bagian = (porsi / total porsi) × jumlah'],
  trik:'Dua persen berurutan dikali, jangan dijumlah.',
  contoh:[
    {src:'Model PK 2026',s:'Gaji X naik Rp100.000 per tahun, begitu juga gaji Y. Dua tahun lalu gaji X dua kali gaji Y, dan sekarang gaji X Rp5.800.000. Gaji Y dua tahun lagi?',l:['X dua tahun lalu = 5,8 − 0,2 = 5,6 juta.','Y dua tahun lalu = 2,8 juta.','Ke dua tahun lagi ada 4 tahun: 2,8 + 0,4 = 3,2 juta.'],a:'Rp3.200.000'},
    {src:'Latihan',s:'Harga naik 25%, lalu diskon 20%. Harga akhirnya?',l:['1,25 × 0,8 = 1.'],a:'Sama dengan harga awal'}
  ],
  kuis:[
    {t:'Harga Rp200.000 naik 10% lalu turun 10%. Harga akhir?',o:['Rp198.000','Rp200.000','Rp202.000','Rp180.000'],p:'200.000 × 1,1 × 0,9.'},
    {t:'Uang Rp480.000 dibagi dengan perbandingan 3 : 4 : 5. Bagian terbesar?',o:['Rp200.000','Rp160.000','Rp120.000','Rp240.000'],p:'1 kotak = 40.000.'},
    {t:'Modal Rp80.000, dijual Rp100.000. Untungnya?',o:['25%','20%','80%','15%'],p:'20.000 / 80.000.'}
  ]},
{ id:'pk0', jalur:'PK', judul:'Jurus P vs Q & Kecukupan Data', ikon:'⚖️', warna:'ungu',
  ringkas:'Dua tipe soal khas PK. Kuasai caranya, poinnya gampang.',
  poin:['**P vs Q:** bandingkan, tidak selalu perlu nilai persis.','**Kecukupan data:** nilai cukup atau tidaknya informasi.','Coba angka nol, negatif, dan pecahan.'],
  rumus:['dua contoh, dua hasil beda → tidak dapat ditentukan','A: (1) saja · B: (2) saja · C: berdua · D: masing-masing · E: tidak cukup'],
  trik:'Jawaban "pasti tidak" juga berarti datanya cukup.',
  contoh:[
    {src:'PK 2025',s:'b dan d bilangan asli. Apakah b > d? (1) b − 5d = 0. (2) b > d + 1.',l:['(1): b = 5d. Karena d bilangan asli, 5d > d. Cukup.','(2): b > d + 1 > d. Cukup.'],a:'Masing-masing pernyataan cukup (D)'},
    {src:'PK 2025',s:'x = 3, t = 7, b = 5, y = 6, c = 2, u = a ≥ 2. P = (u·c·x) − (t·u − u)(b − y), Q = 3.',l:['u·c·x = 6a.','(7a − a)(5 − 6) = −6a.','P = 6a + 6a = 12a ≥ 24.'],a:'P > Q'}
  ],
  kuis:[
    {t:'x > 0. P = x, Q = 1/x.',o:['Tidak dapat ditentukan','P > Q','P < Q','P = Q'],j:0,p:'x = 2 dan x = ½ memberi hasil berbeda.'},
    {t:'Berapa nilai x? (1) x² = 16  (2) x < 0',o:['Keduanya bersama baru cukup','(1) saja cukup','(2) saja cukup','Tidak cukup'],p:'Gabungan: x = −4.'},
    {t:'P = 0,5², Q = 0,5³.',o:['P > Q','P < Q','P = Q','Tidak dapat ditentukan'],j:0,p:'0,25 > 0,125.'}
  ]}
);

