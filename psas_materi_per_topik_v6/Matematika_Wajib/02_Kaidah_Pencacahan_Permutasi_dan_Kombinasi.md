# Matematika Wajib — Kaidah Pencacahan, Permutasi, dan Kombinasi

**Cakupan kisi-kisi:** Indikator 12–17 dan 30–32.

**Cara menggunakan materi:** pelajari definisi, istilah, dasar konsep, hubungan antarkonsep, langkah penerapan, dan contoh mandiri. Dokumen ini merupakan bahan belajar, bukan lembar soal atau kunci. Contoh menggunakan konteks tersendiri dan tidak menyalin narasi, angka, susunan opsi, maupun pembahasan dari paket latihan.

## Peta indikator yang dicakup

| No. | Kompetensi/indikator yang dipelajari | Pembahasan dalam modul |
|---:|---|---|
| 12 | Permutasi dengan syarat posisi | Bagian 3–4 |
| 13 | Kombinasi dengan anggota wajib | Bagian 7–8 |
| 14 | Membentuk bilangan tanpa pengulangan digit | Bagian 9 |
| 15 | Menghitung kode dengan pembatasan digit/posisi | Bagian 9 |
| 16 | Permutasi dengan objek berdampingan | Bagian 5 |
| 17 | Permutasi siklis dengan pembatasan kedekatan | Bagian 6 |
| 30 | Penerapan aturan penjumlahan | Bagian 1 |
| 31 | Penerapan aturan perkalian | Bagian 1, 9 |
| 32 | Analisis permutasi dengan syarat posisi | Bagian 3–6 |

---

## Unit B — Kaidah pencacahan

### 1. Prinsip dasar pencacahan

Kaidah pencacahan digunakan untuk menghitung banyak cara tanpa menuliskan seluruh kemungkinan satu per satu.

**Aturan penjumlahan** digunakan ketika memilih satu dari beberapa pilihan yang saling terpisah. Jika pilihan A dapat dilakukan dengan m cara dan pilihan B dengan n cara, serta seseorang hanya memilih salah satunya, banyak pilihan = m + n.

**Aturan perkalian** digunakan ketika suatu kegiatan terdiri atas beberapa tahap berurutan. Jika tahap pertama memiliki m pilihan dan tahap kedua n pilihan untuk setiap pilihan tahap pertama, banyak cara = m × n.

**Contoh penjumlahan:** seseorang memilih satu moda perjalanan: 4 pilihan bus atau 3 pilihan kereta yang berbeda. Banyak pilihan = 4 + 3 = 7.

**Contoh perkalian:** seragam dibuat dengan 3 pilihan baju dan 2 pilihan celana. Banyak pasangan seragam = 3 × 2 = 6.

Bedakan kata “atau” (sering mengarah ke penjumlahan) dan “dan/kemudian” (sering mengarah ke perkalian), tetapi tetap periksa apakah pilihan saling tumpang tindih dan apakah tahap benar-benar independen.

### 2. Faktorial

Untuk bilangan bulat n ≥ 1:

\[
n!=n(n-1)(n-2)\cdots 2\cdot1,\qquad 0!=1.
\]

Contoh: 5! = 5 × 4 × 3 × 2 × 1 = 120. Faktorial digunakan untuk menghitung susunan objek yang berbeda.

### 3. Permutasi

**Permutasi** adalah penyusunan beberapa objek dengan memperhatikan urutan.

Jika dipilih dan disusun r objek dari n objek berbeda:

\[
{}_nP_r=\frac{n!}{(n-r)!}.
\]

Jika seluruh n objek disusun:

\[
n!.
\]

**Contoh:** sembilan benda koleksi berbeda ditempatkan pada sembilan slot berurutan. Jumlah urutan yang mungkin adalah 9! = 362.880.

Jika satu objek sudah ditetapkan pada satu posisi tertentu dalam barisan tujuh objek, enam objek lainnya dapat disusun pada enam tempat tersisa sebanyak 6! = 720 cara.

### 4. Permutasi dengan syarat posisi

Syarat posisi mengurangi ruang pilihan pada tempat tertentu.

**Contoh:** tujuh karya berbeda dipasang pada tujuh tempat yang berurutan. Satu karya ditetapkan menempati tempat ketiga; enam karya lainnya dapat ditata dalam 6! = 720 cara.

Jika satu objek tertentu boleh menempati salah satu dari dua ujung barisan, hitung dua kasus yang tidak tumpang tindih. Untuk n objek berbeda, banyak susunan yang memenuhi ialah \(2\times(n-1)!\).

Jangan menganggap “di posisi pertama” sama dengan “berdampingan”. Untuk syarat posisi, tempat tertentu sudah ditentukan; untuk syarat berdampingan, objek diperlakukan sebagai satu blok.

### 5. Permutasi dengan syarat berdampingan

Jika dua objek A dan B harus bersebelahan dalam susunan baris, anggap pasangan (AB) sebagai satu blok. Di dalam blok, urutan bisa AB atau BA, sehingga ada 2 susunan.

**Contoh belajar:** sembilan panel foto berbeda disusun berjajar. Dua panel tertentu harus berada berdampingan. Keduanya diperlakukan sebagai satu blok, sehingga ada delapan unit yang dapat disusun. Urutan di dalam blok ada 2 cara; jumlah susunan ialah 8! × 2! = 80.640.

Jika ada tiga objek yang semuanya harus berdampingan, ketiganya menjadi satu blok dan urutan internalnya 3!.

### 6. Permutasi siklis

Susunan melingkar berbeda dari susunan baris karena rotasi seluruh susunan dianggap sama. Banyak susunan n objek berbeda mengelilingi meja bundar:

\[
(n-1)!.
\]

**Contoh:** delapan pembicara duduk melingkar tanpa posisi khusus. Karena rotasi dianggap susunan yang sama, jumlah susunannya (8−1)! = 5.040.

Jika dua orang tertentu tidak boleh berdampingan dalam lingkaran berisi delapan orang, hitung seluruh susunan \((8-1)!\). Kasus terlarang diperoleh dengan menjadikan pasangan tersebut satu blok: \(2\times(7-1)!\). Kurangkan banyak kasus terlarang dari seluruh susunan. Hasilnya \(7!-2(6!)=3.600\).

Rumus ini menganggap rotasi sama, tetapi susunan cermin tetap dihitung berbeda. Jika soal menyatakan gelang/kalung yang bisa dibalik, perhitungannya dapat berbeda.

### 7. Kombinasi

**Kombinasi** adalah pemilihan objek tanpa memperhatikan urutan.

\[
{}_nC_r=\frac{n!}{r!(n-r)!}.
\]

Contoh: empat anggota dipilih dari sebelas relawan untuk satu kelompok kerja tanpa jabatan berbeda:

\[
{}_{11}C_4=330.
\]

Tim A-B-C sama dengan C-B-A karena hanya anggotanya yang penting. Jika masing-masing memiliki jabatan ketua, sekretaris, dan bendahara, urutan/peran menjadi penting sehingga gunakan permutasi.

### 8. Kombinasi dengan anggota wajib

Jika satu anggota tertentu wajib masuk tim, tetapkan anggota tersebut terlebih dahulu. Sisa tempat dipilih dari anggota lain.

**Contoh:** sebuah kelompok kerja terdiri atas lima orang yang dipilih dari dua belas relawan. Satu relawan sudah ditetapkan sebagai anggota. Empat posisi anggota lainnya dipilih dari sebelas relawan yang tersisa:

\[
{}_{11}C_4=330.
\]

Anggota yang sudah ditetapkan tidak boleh dihitung kembali sebagai salah satu pilihan.

Kesalahan umum: menghitung 8C4 lalu mengalikan lagi dengan sesuatu tanpa alasan. Anggota yang diwajibkan sudah mengisi satu tempat.

### 9. Bilangan dan kode tanpa pengulangan

Untuk membentuk bilangan, perhatikan:

- apakah angka nol tersedia;
- apakah nol boleh menjadi digit pertama;
- apakah digit boleh berulang;
- berapa posisi yang harus diisi;
- apakah ada digit yang dilarang.

**Contoh:** membentuk bilangan lima digit dari angka 0 sampai 7 tanpa pengulangan. Digit pertama tidak boleh nol, sehingga pilihan posisi pertama ada tujuh. Posisi berikutnya masing-masing memiliki tujuh, enam, lima, dan empat pilihan. Banyak bilangan yang terbentuk adalah 7 × 7 × 6 × 5 × 4 = 5.880.

**Contoh kode:** PIN digital terdiri atas lima karakter angka yang berbeda, dipilih dari 0–9. Karena PIN adalah kode, digit nol boleh berada di posisi pertama. Banyak pilihan berturut-turut adalah 10, 9, 8, 7, dan 6, sehingga jumlah PIN = 10 × 9 × 8 × 7 × 6 = 30.240.

Kode biasanya boleh diawali 0 kecuali soal menyatakan tidak boleh. Bilangan 4 digit tidak boleh diawali 0. Jangan mencampuradukkan dua konteks ini.


---

### Memilih antara permutasi dan kombinasi

| Ciri situasi | Metode | Alasan |
|---|---|---|
| Mengisi jabatan yang berbeda | Permutasi | Orang yang menjadi ketua dan sekretaris tidak dapat ditukar tanpa mengubah hasil |
| Memilih anggota tim tanpa jabatan | Kombinasi | Kelompok yang sama tetap sama meskipun urutan penyebutan anggotanya berbeda |
| Menyusun urutan tampil | Permutasi | Posisi tampil mengubah susunan |
| Membentuk kelompok kerja | Kombinasi | Fokusnya keanggotaan, bukan urutan |

### Pohon kemungkinan dan aturan pencacahan

Pohon kemungkinan berguna untuk kegiatan bertahap. Setiap cabang menunjukkan pilihan pada tahap berikutnya. Aturan perkalian dapat dipakai ketika jumlah pilihan pada setiap tahap terdefinisi; aturan penjumlahan dipakai untuk alternatif yang saling terpisah. Jika jalur alternatif tidak setara, hitung masing-masing jalur secara terpisah lalu jumlahkan hasilnya.

---

## Rujukan khusus topik

1. Kisi-Kisi PSAS Ganjil 2026/2027 SMAN 2 Pare, Matematika Wajib kelas XII, indikator 12–17 dan 30–32.
2. OpenStax, Contemporary Mathematics, §7.1 The Multiplication Rule for Counting: https://openstax.org/books/contemporary-mathematics/pages/7-1-the-multiplication-rule-for-counting.
3. OpenStax, Contemporary Mathematics, §7.2 Permutations: https://openstax.org/books/contemporary-mathematics/pages/7-2-permutations.
4. OpenStax, Contemporary Mathematics, §7.3 Combinations: https://openstax.org/books/contemporary-mathematics/pages/7-3-combinations.

