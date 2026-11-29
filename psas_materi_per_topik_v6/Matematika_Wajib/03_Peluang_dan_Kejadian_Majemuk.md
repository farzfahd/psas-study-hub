# Matematika Wajib — Peluang dan Kejadian Majemuk

**Cakupan kisi-kisi:** Indikator 18–25 dan 33–35.

**Cara menggunakan materi:** pelajari definisi, istilah, dasar konsep, hubungan antarkonsep, langkah penerapan, dan contoh mandiri. Dokumen ini merupakan bahan belajar, bukan lembar soal atau kunci. Contoh menggunakan konteks tersendiri dan tidak menyalin narasi, angka, susunan opsi, maupun pembahasan dari paket latihan.

## Peta indikator yang dicakup

| No. | Kompetensi/indikator yang dipelajari | Pembahasan dalam modul |
|---:|---|---|
| 18 | Peluang berdasarkan ruang sampel | Bagian 1 |
| 19 | Peluang pada pelemparan dua dadu | Bagian 2 |
| 20 | Peluang kejadian majemuk | Bagian 1, 4 |
| 21 | Peluang gabungan dua kejadian | Bagian 3 |
| 22 | Peluang pengambilan kartu | Bagian 6 |
| 23 | Peluang kejadian dan komplemen | Bagian 5 |
| 24 | Peluang irisan dua kejadian | Bagian 3 |
| 25 | Peluang pengambilan dengan pengembalian | Bagian 7 |
| 33 | Peluang empiris dan frekuensi harapan | Bagian 8 |
| 34 | Peluang berdasarkan sifat bilangan | Bagian 9 |
| 35 | Kombinasi dan peluang pemilihan tim | Bagian 10 |

---

## Unit C — Peluang

### 1. Percobaan, ruang sampel, dan kejadian

- **Percobaan acak:** proses yang hasilnya belum dapat dipastikan sebelum dilakukan, tetapi hasil-hasil yang mungkin dapat didaftar atau dimodelkan.
- **Ruang sampel (S):** himpunan semua hasil yang mungkin.
- **Titik sampel:** satu hasil dalam ruang sampel.
- **Kejadian (A):** himpunan bagian dari ruang sampel.

Jika semua hasil memiliki peluang sama:

\[
P(A)=\frac{n(A)}{n(S)}.
\]

Peluang selalu berada antara 0 dan 1. P(A)=0 berarti mustahil, sedangkan P(A)=1 berarti pasti. Jika suatu percobaan memiliki hasil-hasil yang tidak sama mungkin, peluang tidak boleh dihitung hanya dengan membagi banyak anggota kejadian oleh banyak anggota ruang sampel; gunakan peluang tiap hasil atau model probabilitas yang sesuai. Tabel dua arah dan diagram pohon membantu mendaftar hasil agar tidak terlewat.

**Contoh:** dua proses pemeriksaan komponen berlangsung independen. Peluang komponen pertama lolos adalah 0,9, sedangkan peluang komponen kedua lolos adalah 0,8. Peluang keduanya lolos ialah \(0,9\times0,8=0,72\), karena hasil pemeriksaan pertama tidak mengubah peluang proses kedua.

### 2. Peluang pelemparan dua dadu

Dua dadu enam sisi yang adil menghasilkan 6 × 6 = 36 pasangan berurutan. Pasangan (2,6) berbeda dari (6,2), karena dadu pertama dan kedua dapat dibedakan.

Contoh peluang jumlah dua mata dadu sama dengan 10: pasangan berurutan yang memenuhi adalah (4,6), (5,5), dan (6,4). Ada 3 hasil dari 36 pasangan yang sama mungkin, sehingga peluangnya \(3/36=1/12\).

Untuk setiap kejadian, peluang dihitung dari banyak hasil yang memenuhi dibanding seluruh hasil yang sama mungkin.

Jangan menghitung pasangan terbalik sebagai hasil yang sama jika kedua dadu merupakan dua benda berbeda.

### 3. Gabungan dan irisan kejadian

- **Irisan A ∩ B:** hasil yang memenuhi A dan B sekaligus.
- **Gabungan A ∪ B:** hasil yang memenuhi A atau B atau keduanya.

Rumus umum:

\[
P(A\cup B)=P(A)+P(B)-P(A\cap B).
\]

Bagian irisan dikurangi sekali karena jika langsung menjumlah P(A)+P(B), hasil yang berada di kedua kejadian terhitung dua kali.

Jika A dan B saling lepas (tidak dapat terjadi bersamaan), P(A∩B)=0, sehingga:

\[
P(A\cup B)=P(A)+P(B).
\]

**Contoh:** sebuah bilangan dipilih dari 1 sampai 12. A adalah kejadian terpilih kelipatan tiga; B adalah kejadian terpilih bilangan prima. Irisan A dan B berisi bilangan yang memenuhi kedua sifat sekaligus. Tuliskan anggotanya lebih dahulu, lalu gunakan banyak anggota irisan untuk menghitung peluang gabungan.

### 4. Kejadian saling lepas dan saling bebas

Kedua istilah ini tidak sama.

| Saling lepas | Saling bebas |
|---|---|
| A dan B tidak dapat terjadi bersamaan; A∩B kosong | Terjadinya A tidak mengubah peluang B, dan sebaliknya |
| P(A∩B)=0 | P(A∩B)=P(A)×P(B) |
| Contoh pada satu kali lempar dadu: A=angka 2, B=angka 5 | Contoh dua kali lempar koin: hasil lemparan pertama tidak mengubah lemparan kedua |

Kejadian saling bebas dapat terjadi bersamaan, misalnya dua lemparan koin sama-sama menghasilkan gambar. Kejadian saling lepas pada satu percobaan dengan peluang positif tidak saling bebas.

### 5. Komplemen kejadian

Komplemen A, ditulis Aᶜ atau A', berarti kejadian “A tidak terjadi”.

\[
P(A^c)=1-P(A).
\]

Contoh: jika kejadian A adalah “paling sedikit satu sisi dadu menunjukkan angka enam” dalam beberapa lemparan, komplemennya adalah “tidak ada lemparan yang menunjukkan angka enam”. Menghitung peluang komplemen sering lebih ringkas daripada menghitung semua kemungkinan A satu per satu.

Gunakan komplemen ketika menghitung langsung kejadian yang ditanyakan lebih rumit daripada menghitung kejadian lawannya.

### 6. Peluang pengambilan kartu

Satu set kartu remi standar berisi 52 kartu tanpa joker, terdiri atas empat jenis/suit: sekop (spade), hati (heart), wajik (diamond), dan keriting (club). Setiap suit memiliki 13 kartu: A, 2–10, J, Q, K. Kartu merah adalah hati dan wajik; kartu hitam adalah sekop dan keriting. Kartu wajah (face cards) biasanya J, Q, K.

Contoh: peluang mengambil satu kartu As dari set kartu standar tanpa joker adalah 4/52 = 1/13, sebab terdapat empat kartu As dalam satu dek.

Sebutkan asumsi “set kartu standar tanpa joker” apabila soal tidak menyatakan secara rinci, agar ruang sampel jelas.

### 7. Pengambilan dengan pengembalian dan tanpa pengembalian

- **Dengan pengembalian:** objek yang diambil dikembalikan sebelum pengambilan berikutnya. Komposisi awal pulih; pada model ideal, peluang pengambilan kedua tidak berubah karena hasil pertama. Tahap biasanya saling bebas.
- **Tanpa pengembalian:** objek yang sudah diambil tidak dikembalikan. Komposisi berubah sehingga peluang pengambilan berikutnya dapat berubah; tahap biasanya saling bergantung.

Contoh: sebuah wadah berisi lima keping hitam dan tiga keping putih. Dua keping diambil satu per satu.

Dengan pengembalian, peluang terambil dua keping hitam adalah:

\[
\frac58\times\frac58=\frac{25}{64}.
\]

Tanpa pengembalian, setelah keping hitam pertama tidak dikembalikan, tersisa empat keping hitam dari tujuh keping:

\[
\frac58\times\frac47=\frac{20}{56}=\frac5{14}.
\]

### 8. Peluang empiris dan frekuensi harapan

Peluang dapat didekati melalui model teoretis, data percobaan, atau penilaian berbasis informasi. **Peluang empiris** didasarkan pada hasil pengamatan atau percobaan berulang:

\[
P_{emp}(A)=\frac{\text{frekuensi kejadian A}}{\text{banyak percobaan}}.
\]

**Frekuensi harapan** untuk n percobaan adalah:

\[
F_h=n\times P(A).
\]

Contoh: dalam 48 pengamatan, suatu mesin beroperasi sesuai standar sebanyak 36 kali. Peluang empiris beroperasi sesuai standar adalah 36/48 = 0,75. Jika pengamatan serupa dilakukan 240 kali, frekuensi harapan kondisi tersebut adalah 240 × 0,75 = 180 kali. Nilai harapan bukan jaminan bahwa hasil aktual tepat sama.

### 9. Peluang berdasarkan sifat bilangan

Saat memilih bilangan dari suatu himpunan, tulis terlebih dahulu semua sifat yang dimaksud dan tentukan irisan kejadian.

Contoh: satu bilangan dipilih dari 1 sampai 24. A adalah bilangan kelipatan tiga (8 anggota), sedangkan B adalah bilangan genap (12 anggota). Irisannya merupakan kelipatan enam, yaitu 6, 12, 18, dan 24 (4 anggota). Maka banyak anggota gabungan adalah 8 + 12 − 4 = 16 dan peluang gabungan = 16/24 = 2/3.

### 10. Kombinasi dan peluang pemilihan tim

Jika tim dipilih tanpa jabatan dan urutan anggota tidak penting, gunakan kombinasi.

Contoh: tim dokumentasi beranggotakan lima orang dipilih dari delapan calon dokumentator dan enam calon pencatat lapangan. Tim harus memuat dua dokumentator dan tiga pencatat.

Banyak tim yang memenuhi:

\[
{}_8C_2\times{}_6C_3=28\times20=560.
\]

Banyak semua tim lima orang dari empat belas calon:

\[
{}_{14}C_5=2002.
\]

Peluangnya adalah 560/2002 = 280/1001 = 40/143. Perhatikan bahwa peran tidak dibedakan di dalam masing-masing kelompok; yang dihitung ialah pilihan anggotanya.

Jika ada jabatan berbeda (ketua, sekretaris, bendahara), urutan/peran menjadi penting dan tidak lagi cukup menggunakan kombinasi biasa.

### 11. Kesalahan umum peluang dan pencacahan

- Menukar permutasi dan kombinasi: tanyakan apakah urutan/peran penting.
- Lupa mengunci anggota atau posisi yang diwajibkan.
- Salah menangani digit nol pada bilangan, atau menganggap kode dan bilangan sama.
- Pada susunan melingkar, memakai n! padahal rotasi dianggap sama.
- Menghitung gabungan dengan menjumlahkan dua peluang tanpa mengurangi irisan padahal keduanya bisa terjadi bersamaan.
- Menganggap saling lepas sama dengan saling bebas.
- Mengalikan peluang pengambilan tanpa pengembalian seolah peluang tahap kedua tidak berubah.
- Menganggap frekuensi harapan pasti terjadi persis dalam percobaan nyata.
- Pada dadu berurutan, mengabaikan bahwa (2,5) dan (5,2) adalah hasil berbeda.

---

## Rujukan khusus topik

1. Kisi-Kisi PSAS Ganjil 2026/2027 SMAN 2 Pare, Matematika Wajib kelas XII, indikator 18–25 dan 33–35.
2. OpenStax, Contemporary Mathematics, §7.5 Basic Concepts of Probability: https://openstax.org/books/contemporary-mathematics/pages/7-5-basic-concepts-of-probability.
3. OpenStax, Contemporary Mathematics, §7.6 Probability with Permutations and Combinations: https://openstax.org/books/contemporary-mathematics/pages/7-6-probability-with-permutations-and-combinations.
4. OpenStax, Contemporary Mathematics, §7.8 The Addition Rule for Probability: https://openstax.org/books/contemporary-mathematics/pages/7-8-the-addition-rule-for-probability.

