# Peta Angka belajar PK & PM UTBK sambil main

Buka `index.html` di browser (Chrome/Edge/Firefox/Safari). Tidak perlu instalasi atau internet.
Progres tersimpan di browser itu (localStorage).

## Menambah materi dan soal
| Mau apa | Edit file |
|---|---|
| Materi, contoh soal, kuis PK | `js/data/materi-pk.js` |
| Materi, contoh soal, kuis PM | `js/data/materi-pm.js` |
| Soal Try Out | `js/data/soal-to.js` |

Soal try out pilihan ganda (j = urutan jawaban benar, mulai dari 0):

    {t:'2 + 3 = ?', o:['4','5','6','7','8'], j:1, p:'Pembahasannya'},

Soal isian angka:

    {t:'2 x 6 = ?', isian:'12', p:'Pembahasannya'},

Kuis bab: tulis jawaban benar di urutan PERTAMA (tampilannya diacak otomatis).
Setiap baris soal diakhiri koma. Kalau halaman jadi kosong, biasanya ada koma atau tanda petik yang kurang.

Bab baru juga perlu game dengan `id` yang sama (`LABS['id']` di folder `js/games/`).

## Level Arena Koordinat
Ada di `js/games/arena.js`, daftar `LEVELS`: `p` posisi pemain, `musuh`, `batu` [x, y, lebar, tinggi].


## Tambahan versi 2
- `js/data/dalam-pk.js`, `dalam-pm.js`: penjelasan mendalam tiap bab.
- `js/data/soal-baru.js`: soal bergambar dan TO Prediksi 2027.
- `js/figures.js`: pembuat gambar soal. `js/anim.js`: video animasi.
- `js/games/petualangan.js`: game arena.
