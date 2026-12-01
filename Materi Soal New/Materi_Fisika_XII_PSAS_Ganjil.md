# MODUL PEMBELAJARAN FISIKA KELAS XII
## Persiapan PSAS Ganjil 2026/2027

**Cakupan:** listrik statis, listrik arus searah, medan magnet dan gaya Lorentz, induksi elektromagnetik dan transformator, serta arus bolak-balik.

**Dasar penyusunan:** kisi-kisi belajar siswa PSAS Ganjil Fisika Kelas XII tahun pelajaran 2026/2027. Materi disusun mengikuti urutan indikator pada kisi-kisi. Buku utama rujukan konsep adalah *College Physics 2e* dari OpenStax; rincian fenomena petir diperkuat dengan materi NOAA/National Weather Service. Modul ini menerangkan konsep dan metode umum, bukan menyalin soal latihan yang diunggah.

---

# Petunjuk menggunakan modul

1. Pelajari pengertian dan gambaran fisik sebelum menghafal persamaan. Setiap persamaan harus dipahami sebagai hubungan antarbesaran, bukan sekadar pola substitusi angka.
2. Tulis besaran yang diketahui, besaran yang ditanya, satuan SI, dan asumsi sistem sebelum menghitung.
3. Pada soal arah, tentukan arah arus atau gerak, arah medan, lalu gunakan kaidah tangan kanan atau Hukum Lenz. Jangan menebak arah dari tanda positif dan negatif saja.
4. Pada rangkaian, identifikasi terlebih dahulu apakah komponen tersusun seri, paralel, atau gabungan. Gambar ulang simpul dan cabang jika diagram padat.
5. Periksa hasil melalui satuan, orde besaran, batas fisik, dan substitusi balik.

## Konvensi dan konstanta

| Besaran | Simbol | Nilai/satuan yang umum dipakai |
|---|---|---|
| Muatan elementer | \(e\) | \(1{,}60\times10^{-19}\,\text{C}\) |
| Konstanta Coulomb | \(k\) | \(8{,}99\times10^9\,\text{N m}^2/\text{C}^2\), sering dibulatkan \(9{,}0\times10^9\) |
| Permitivitas vakum | \(\varepsilon_0\) | \(8{,}85\times10^{-12}\,\text{F/m}\) |
| Permeabilitas vakum | \(\mu_0\) | \(4\pi\times10^{-7}\,\text{T m/A}\) |
| Muatan | \(Q,q\) | coulomb (C) |
| Arus | \(I\) | ampere (A) |
| Tegangan/GGL | \(V,\mathcal E\) | volt (V) |
| Hambatan | \(R\) | ohm (\(\Omega\)) |
| Kapasitansi | \(C\) | farad (F) |
| Medan listrik | \(E\) | N/C atau V/m |
| Induksi magnetik | \(B\) | tesla (T) |
| Fluks magnetik | \(\Phi_B\) | weber (Wb) |
| Frekuensi | \(f\) | hertz (Hz) |

**Konversi yang sering diperlukan:** \(1\,\mu\text{C}=10^{-6}\,\text{C}\), \(1\,\text{nC}=10^{-9}\,\text{C}\), \(1\,\text{mA}=10^{-3}\,\text{A}\), \(1\,\text{k}\Omega=10^3\,\Omega\), \(1\,\mu\text{F}=10^{-6}\,\text{F}\), \(1\,\text{mT}=10^{-3}\,\text{T}\), dan \(1\,\text{kWh}=3{,}6\times10^6\,\text{J}\).

---

# BAB 1 — LISTRIK STATIS DAN FENOMENA PETIR

## 1.1 Muatan listrik dan pemisahan muatan

Muatan listrik adalah sifat materi yang menyebabkan benda mengalami interaksi listrik. Ada dua jenis muatan, yaitu positif dan negatif. Muatan sejenis saling tolak-menolak, sedangkan muatan berlainan jenis saling tarik-menarik. Dalam model atom sederhana, proton bermuatan positif berada di inti, elektron bermuatan negatif berada di sekitar inti, dan neutron tidak bermuatan. Pada proses listrik statis sehari-hari, partikel yang paling mudah berpindah antarbenda adalah elektron; proton tidak berpindah bebas dari satu benda padat ke benda lain.

Benda netral memiliki jumlah muatan positif dan negatif yang seimbang. Benda menjadi negatif jika memperoleh elektron berlebih dan menjadi positif jika kehilangan elektron. Muatan total dalam sistem tertutup kekal: muatan tidak diciptakan atau dimusnahkan, melainkan dipindahkan atau dipisahkan. Karena itu, ketika dua benda digosok, satu benda dapat menjadi negatif dan benda lain positif; kedua muatan itu bukan muncul dari ketiadaan.

**Efek tribolistrik (triboelectric effect)** adalah pemisahan muatan yang dapat terjadi ketika dua bahan bersentuhan lalu terpisah, termasuk melalui gesekan. Kecenderungan suatu bahan menerima atau melepaskan elektron bergantung pada pasangan bahan, kondisi permukaan, kelembapan, dan keadaan kontak. Pernyataan sederhana seperti “semua benda yang digosok selalu menjadi positif” tidak benar; tanda muatan bergantung pada bahan yang berinteraksi.

Tiga cara umum memberi muatan adalah gesekan, konduksi, dan induksi. Pada konduksi, benda bermuatan menyentuh benda lain sehingga muatan dapat berpindah. Pada induksi, benda bermuatan didekatkan tanpa menyentuh sehingga muatan dalam konduktor terpisah; jika konduktor dihubungkan ke tanah dan kemudian sambungan serta benda penginduksi dilepas dalam urutan yang tepat, konduktor dapat tertinggal bermuatan.

## 1.2 Hukum Coulomb

Hukum Coulomb menyatakan bahwa besar gaya elektrostatik antara dua muatan titik sebanding dengan hasil kali besar kedua muatan dan berbanding terbalik dengan kuadrat jarak di antara keduanya:

\[
F=k\frac{|q_1q_2|}{r^2}.
\]

Persamaan tersebut memberikan **besar** gaya. Arah gaya ditentukan dari tanda muatan: gaya menuju muatan lain untuk pasangan berlainan tanda (tarik-menarik), dan menjauhi muatan lain untuk pasangan sejenis (tolak-menolak). Gaya bekerja sepanjang garis yang menghubungkan kedua muatan. Pada medium selain vakum, gaya dapat berbeda karena permitivitas medium; soal sekolah biasanya menyatakan udara/vakum sehingga konstanta Coulomb dapat dipakai.

Jika muatan tidak berubah, perbandingan dua keadaan lebih praktis daripada menghitung gaya dari awal:

\[
\frac{F_2}{F_1}=\left(\frac{r_1}{r_2}\right)^2.
\]

Artinya, jarak menjadi setengah menyebabkan gaya menjadi empat kali; jarak menjadi tiga kali menyebabkan gaya menjadi sepersembilan. Jangan mengubah perbandingan jarak secara linear karena ketergantungan gaya adalah kuadrat terbalik.

**Contoh kerja mandiri:** dua muatan tetap dipisahkan oleh jarak awal \(r\). Jarak kemudian dibuat \(1/3\) dari jarak semula. Perbandingan gaya baru terhadap gaya awal adalah \((r/(r/3))^2=9\). Tidak perlu mengetahui nilai kedua muatan untuk memperoleh perbandingan ini.

Untuk mencari jarak baru ketika gaya target diketahui:

\[
r_2=r_1\sqrt{\frac{F_1}{F_2}}.
\]

Akar kuadrat penting karena jarak berada pada penyebut kuadrat. Kesalahan umum adalah memakai \(r_2=r_1(F_1/F_2)\), yang menghilangkan akar dan menghasilkan skala jarak yang keliru.

## 1.3 Medan listrik dan titik medan nol

Medan listrik menggambarkan pengaruh listrik yang ditimbulkan muatan pada ruang di sekitarnya. Secara definisi, medan listrik di suatu titik adalah gaya listrik per satuan muatan uji positif:

\[
\vec E=\frac{\vec F}{q_0}.
\]

Untuk muatan titik \(Q\), besar medan pada jarak \(r\) adalah

\[
E=k\frac{|Q|}{r^2}.
\]

Arah medan menjauhi muatan positif dan menuju muatan negatif. Medan adalah besaran vektor, sehingga medan dari beberapa muatan harus dijumlahkan secara vektor. Jangan menjumlahkan besar medan secara langsung jika arahnya berbeda.

Untuk dua muatan **sejenis**, titik medan resultan nol dapat berada di antara kedua muatan karena arah medan di daerah antara keduanya berlawanan. Di titik nol, besar medan dari masing-masing muatan sama:

\[
\frac{k|Q_1|}{x^2}=\frac{k|Q_2|}{(d-x)^2},
\]

apabila \(Q_1\) berada di \(x=0\), \(Q_2\) berada di \(x=d\), dan titik yang dicari berada di antara keduanya. Setelah akar diambil, perhatikan bahwa jarak ke muatan pertama adalah \(x\), sedangkan jarak ke muatan kedua adalah \(d-x\). Hasil penyelesaian langsungnya adalah

\[
x=\frac{d\sqrt{|Q_1|}}{\sqrt{|Q_1|}+\sqrt{|Q_2|}}.
\]

Untuk muatan berlainan tanda, medan di antara muatan searah sehingga tidak saling meniadakan di bagian tersebut; titik nol, jika ada, berada di luar segmen dan penentuan letaknya perlu analisis tanda.

## 1.4 Kapasitor keping sejajar

Kapasitor adalah komponen yang menyimpan muatan terpisah dan energi listrik dalam medan listrik. Kapasitansi didefinisikan sebagai perbandingan besar muatan pada salah satu keping terhadap beda potensial antarkeping:

\[
C=\frac{Q}{V}.
\]

Untuk kapasitor keping sejajar ideal dengan luas keping \(A\), jarak antarkeping \(d\), dan bahan di antaranya memiliki permitivitas \(\varepsilon\), kapasitansinya

\[
C=\frac{\varepsilon A}{d}.
\]

Dalam vakum, \(\varepsilon=\varepsilon_0\). Jika ruang antarkeping seluruhnya diisi bahan dielektrik dengan konstanta dielektrik relatif \(\kappa\), maka \(\varepsilon=\kappa\varepsilon_0\) dan kapasitansi menjadi \(\kappa\) kali nilai awal. Dengan demikian, luas keping lebih besar meningkatkan kapasitansi; jarak lebih besar menurunkannya; bahan dielektrik dengan \(\kappa\) lebih besar menaikkannya. Energi yang tersimpan pada kapasitor ideal adalah

\[
U=\frac12CV^2=\frac12QV=\frac{Q^2}{2C}.
\]

Saat membandingkan beberapa kapasitor, gunakan faktor yang benar-benar tercantum. Kapasitor dengan luas dua kali dan jarak dua kali tidak otomatis lebih besar: kedua pengaruh saling meniadakan bila bahan sama. Perbandingan kapasitansi dapat dilakukan tanpa menghitung nilai absolut:

\[
\frac{C_1}{C_2}=\frac{\varepsilon_1}{\varepsilon_2}\frac{A_1}{A_2}\frac{d_2}{d_1}.
\]

## 1.5 Susunan kapasitor seri dan paralel

Pada susunan **paralel**, setiap kapasitor terhubung pada pasangan simpul yang sama sehingga beda potensial tiap kapasitor sama. Kapasitansi pengganti adalah

\[
C_{p}=C_1+C_2+\cdots.
\]

Muatan total merupakan jumlah muatan tiap kapasitor. Karena \(Q=CV\), pada tegangan sama, kapasitor yang lebih besar menyimpan muatan lebih besar.

Pada susunan **seri**, kapasitor tersambung berurutan tanpa percabangan di antara komponennya. Besar muatan pada tiap kapasitor seri sama, sedangkan tegangan total terbagi. Kapasitansi pengganti memenuhi

\[
\frac{1}{C_s}=\frac{1}{C_1}+\frac{1}{C_2}+\cdots.
\]

Untuk dua kapasitor seri, bentuk ringkasnya \(C_s=C_1C_2/(C_1+C_2)\). Kapasitansi pengganti seri selalu lebih kecil daripada kapasitansi terkecil yang disusun. Ini menjadi pemeriksaan cepat untuk mendeteksi kesalahan hitung.

Rangkaian gabungan diselesaikan dari bagian yang paling jelas: identifikasi kelompok paralel/seri, ganti kelompok dengan kapasitor ekuivalen, lalu ulangi sampai tersisa satu kapasitor. Jangan menyatakan dua kapasitor paralel hanya karena gambarnya berdampingan; syaratnya adalah kedua ujung masing-masing kapasitor terhubung ke dua simpul yang sama.

## 1.6 Petir: pemisahan muatan hingga guntur

Di dalam awan badai, tumbukan antara partikel es, kristal es, dan butir air dalam arus udara naik-turun dapat memindahkan muatan. Pemisahan muatan tersebut membentuk daerah yang relatif lebih negatif dan lebih positif dalam awan. Mekanisme rinci bergantung pada kondisi mikrofisika awan; untuk tingkat sekolah, fokusnya adalah bahwa interaksi/tumbukan partikel menyebabkan pemisahan muatan, kemudian medan listrik awan menjadi sangat kuat.

Ketika awan bermuatan berada di atas permukaan bumi, medan listrik awan menyebabkan **induksi elektrostatik** pada permukaan bumi. Muatan di permukaan dan benda-benda tinggi mengalami redistribusi; pada wilayah di bawah daerah awan yang negatif, muatan positif terinduksi relatif terkumpul. Induksi tidak berarti bumi memperoleh muatan total baru dari awan; yang terutama terjadi adalah pemisahan atau redistribusi muatan akibat pengaruh medan luar.

Jika medan listrik lokal cukup kuat untuk melampaui kemampuan udara mempertahankan sifat isolatornya, udara mengalami **tembus dielektrik** dan terionisasi. Elektron serta ion membuat jalur udara menjadi jauh lebih konduktif. Pada kilat awan-ke-bumi negatif yang umum, saluran bermuatan negatif yang bercabang berkembang turun dalam tahapan bertingkat, disebut **stepped leader**. Saat ujung saluran mendekati tanah, medan listrik lokal dapat memicu saluran muatan positif yang tumbuh ke atas dari objek di permukaan, disebut **upward streamer**.

Ketika stepped leader dan salah satu upward streamer tersambung, terbentuk jalur konduktif kontinu. Pelepasan muatan yang sangat cepat menghasilkan arus besar dan kilatan terang yang dikenal sebagai **return stroke**. Jalur pelepasan memanaskan udara dengan sangat cepat; udara mengembang secara mendadak dan menghasilkan gelombang tekanan yang terdengar sebagai **guntur**. Guntur bukan suara gesekan awan, bukan ledakan awan, dan bukan bunyi yang timbul karena cahaya petir.

**Urutan konsep yang harus dibedakan:** pemisahan muatan di awan → induksi/redistribusi muatan di permukaan → medan lokal mengionisasi udara → stepped leader turun dan upward streamer naik → keduanya tersambung → return stroke dan pemanasan cepat udara → gelombang tekanan/guntur. Urutan ini adalah gambaran konseptual; kilat dapat terjadi di dalam awan, antarawan, maupun antara awan dan bumi.

### Istilah petir yang sering tertukar

- **Stepped leader:** saluran awal yang berkembang bertahap dari awan menuju permukaan pada peristiwa kilat negatif awan-ke-bumi yang umum.
- **Upward streamer:** saluran bermuatan berlawanan yang tumbuh ke atas dari objek di permukaan ketika medan listrik lokal sangat kuat.
- **Attachment/connection:** peristiwa tersambungnya leader dan streamer sehingga jalur konduktif lengkap.
- **Return stroke:** gelombang arus sangat terang yang merambat sepanjang saluran setelah jalur terbentuk.
- **Thunder/guntur:** gelombang bunyi akibat pemanasan dan pemuaian udara yang sangat cepat oleh saluran petir.

---

## 1.7 Contoh hitungan listrik statis

**Contoh A — gaya Coulomb.** Dua muatan titik masing-masing bernilai \(+3\,\mu\text{C}\) dan \(-2\,\mu\text{C}\), terpisah 0,30 m di udara. Dengan \(k=9\times10^9\), besar gaya adalah

\[
F=9\times10^9\frac{(3\times10^{-6})(2\times10^{-6})}{(0,30)^2}=0,60\,\text{N}.
\]

Karena tanda muatan berbeda, gaya bersifat tarik-menarik. Jika jarak dibuat setengah sementara muatan tetap, gaya menjadi empat kali, yaitu 2,40 N. Perhatikan bahwa perubahan jarak dikuadratkan.

**Contoh B — titik medan nol.** Muatan \(+1\,\mu\text{C}\) berada di \(x=0\), sedangkan \(+4\,\mu\text{C}\) berada di \(x=0,45\,\text{m}\). Titik nol berada di antara keduanya:

\[
x=\frac{0,45\sqrt1}{\sqrt1+\sqrt4}=0,15\,\text{m}.
\]

Jadi titik tersebut berjarak 0,15 m dari muatan pertama dan 0,30 m dari muatan kedua. Titik lebih dekat ke muatan yang lebih kecil agar besar kedua medan dapat seimbang.

**Contoh C — kapasitor keping sejajar.** Jika \(\kappa=2,5\), luas keping 0,040 m², dan jarak antarkeping 2,0 mm, maka

\[
C=\kappa\varepsilon_0\frac{A}{d}=2,5(8,854\times10^{-12})\frac{0,040}{0,0020}
=4,43\times10^{-10}\,\text{F}.
\]

Nilai tersebut setara dengan sekitar 443 pF. Pastikan milimeter diubah menjadi meter sebelum substitusi. Jika jarak tidak diubah dan luas dibuat dua kali, kapasitansi juga menjadi dua kali.

**Contoh D — jaringan kapasitor.** Kapasitor 10 μF dan 15 μF disusun seri, lalu hasilnya dipasang paralel dengan kapasitor 4 μF. Bagian seri menghasilkan \(C_s=(1/10+1/15)^{-1}=6\,\mu\text{F}\). Karena hasil itu paralel dengan 4 μF, kapasitansi total menjadi 10 μF. Urutan reduksi harus mengikuti simpul rangkaian; jangan menjumlahkan semua nilai jika tidak semuanya paralel.

---

# BAB 2 — LISTRIK ARUS SEARAH (DC)

## 2.1 Arus, tegangan, hambatan, dan Hukum Ohm

Arus listrik adalah laju aliran muatan melalui penampang penghantar:

\[
I=\frac{\Delta Q}{\Delta t}.
\]

Satu ampere berarti satu coulomb muatan melewati penampang setiap sekon. Arah arus konvensional didefinisikan searah gerak muatan positif; pada logam, elektron bergerak rata-rata berlawanan arah dengan arus konvensional.

Tegangan adalah beda potensial listrik antara dua titik, yaitu energi potensial listrik per satuan muatan. Hambatan menyatakan seberapa besar komponen menghambat arus. Untuk resistor ohmik pada kondisi fisik tetap, Hukum Ohm menyatakan

\[
V=IR.
\]

Persamaan ini bukan berarti setiap komponen selalu ohmik pada semua kondisi. Lampu pijar, dioda, dan beberapa komponen lain dapat memiliki hubungan arus-tegangan nonlinier.

## 2.2 Rangkaian seri, paralel, dan terang lampu

Komponen seri berada pada satu jalur tanpa percabangan di antara komponen; arus yang melewati setiap komponen sama. Hambatan pengganti:

\[
R_s=R_1+R_2+\cdots.
\]

Tegangan sumber terbagi pada tiap resistor. Untuk resistor seri, pembagi tegangan memberi

\[
V_i=V_{sumber}\frac{R_i}{R_{total}}.
\]

Komponen paralel terhubung pada dua simpul yang sama; tegangan pada setiap cabang sama. Hambatan pengganti memenuhi

\[
\frac{1}{R_p}=\frac{1}{R_1}+\frac{1}{R_2}+\cdots.
\]

Hambatan pengganti paralel lebih kecil daripada hambatan cabang terkecil. Arus cabang mengikuti \(I_i=V/R_i\), sehingga pada tegangan sama resistor yang lebih kecil dilewati arus lebih besar.

Terang lampu berkaitan dengan daya listrik yang diterima dan diubah menjadi energi cahaya serta panas. Untuk lampu identik dengan karakteristik sama, perbandingan daya dapat dipakai untuk membandingkan terang. Pada resistor, daya dapat dihitung dengan

\[
P=VI=I^2R=\frac{V^2}{R}.
\]

Jangan menyimpulkan lampu paralel selalu lebih terang hanya karena “paralel”; kesimpulan itu bergantung pada tegangan sumber dan karakteristik lampu. Untuk lampu identik yang dipasang pada tegangan sumber ideal, masing-masing lampu paralel mendapat tegangan penuh sumber. Pada rangkaian campuran, hitung arus atau tegangan tiap cabang lebih dahulu. Jika dua lampu identik berada seri pada satu cabang, keduanya berbagi tegangan cabang sama besar; lampu yang berada sendiri di cabang paralel menerima tegangan cabang penuh.

## 2.3 Pembagi tegangan

Pada resistor seri, arus sama sehingga jatuh tegangan sebanding dengan hambatan. Karena itu, resistor yang hambatannya lebih besar menerima bagian tegangan lebih besar. Rumus pembagi tegangan untuk resistor \(R_x\) dalam satu rangkaian seri adalah

\[
V_x=V_s\frac{R_x}{\sum R}.
\]

Rasio ini berlaku untuk sumber ideal dan resistor seri. Jika ada beban yang dipasang paralel pada salah satu resistor, hambatan ekuivalen cabang berubah; rumus sederhana harus diterapkan pada rangkaian ekuivalen yang benar, bukan pada nilai resistor awal begitu saja.

## 2.4 Hukum Kirchhoff II untuk satu loop

Hukum Kirchhoff I (aturan simpul) menyatakan jumlah arus masuk simpul sama dengan jumlah arus keluar, sebagai konsekuensi kekekalan muatan. Hukum Kirchhoff II (aturan loop) menyatakan jumlah aljabar perubahan potensial sepanjang lintasan tertutup sama dengan nol, sebagai konsekuensi kekekalan energi:

\[
\sum \Delta V=0.
\]

Ketika menelusuri loop, melewati sumber dari terminal negatif ke positif memberi kenaikan potensial \(+\mathcal E\); dari positif ke negatif memberi penurunan \(-\mathcal E\). Melewati resistor searah arus memberi penurunan \(-IR\); berlawanan arah arus memberi kenaikan \(+IR\). Jika arah arus awal yang diasumsikan ternyata berlawanan dari hasil, nilai arus akan negatif; artinya arah sebenarnya berlawanan, bukan perhitungan gagal.

Untuk satu loop dengan dua baterai yang saling membantu, GGL aljabar dijumlahkan; jika saling berlawanan, GGL aljabarnya dikurangkan. Untuk tiga hambatan seri, hambatan total adalah jumlah ketiganya. Setelah konvensi tanda dipilih, persamaan loop dapat disusun secara konsisten. Jangan menjumlahkan semua GGL sebagai positif tanpa memperhatikan orientasi polaritas sumber.

## 2.5 Energi listrik dan biaya pemakaian

Daya listrik adalah laju perubahan energi:

\[
P=VI.
\]

Untuk alat dengan daya tertera \(P\) yang dipakai selama waktu \(t\), energi listrik adalah

\[
W=Pt.
\]

Dalam tagihan rumah tangga, energi lazim dinyatakan dalam kilowatt-jam (kWh). Jika daya dalam watt dan waktu dalam jam:

\[
W(\text{kWh})=\frac{P(\text{W})}{1000}\times t(\text{jam}).
\]

Untuk penggunaan harian selama 30 hari, kalikan energi per hari dengan 30. Untuk beberapa alat, hitung energi masing-masing lalu jumlahkan. Biaya energi sederhana:

\[
\text{Biaya}=W_{bulan}(\text{kWh})\times \text{tarif (Rp/kWh)}.
\]

Perhatikan jumlah unit alat. Jika ada empat lampu berdaya sama, daya total lampu adalah empat kali daya satu lampu. Hindari mengalikan jumlah unit dua kali, dan pastikan jam pemakaian per hari tidak tertukar dengan jam pemakaian bulanan.

---

## 2.6 Contoh hitungan rangkaian DC

**Contoh A — pembagi tegangan.** Resistor 6 Ω dan 12 Ω disusun seri pada sumber 30 V. Hambatan total 18 Ω, sehingga arusnya \(I=30/18=1,67\,\text{A}\). Tegangan pada resistor 12 Ω adalah \(V_{12}=I(12)=20\,\text{V}\), atau langsung \(30(12/18)=20\,\text{V}\). Jumlah tegangan kedua resistor harus kembali menjadi 30 V.

**Contoh B — Hukum Kirchhoff II.** Satu loop memiliki sumber 21 V dan 9 V yang saling berlawanan, serta tiga resistor seri 3 Ω, 8 Ω, dan 9 Ω. GGL resultan adalah 12 V dan hambatan total 20 Ω. Arus loop \(I=12/20=0,60\,\text{A}\). Jika arah loop diasumsikan sebaliknya, hasilnya bertanda negatif; besar arus tetap 0,60 A dan arah sebenarnya berlawanan dari asumsi.

**Contoh C — energi dan biaya.** Dua lampu 12 W menyala 5 jam per hari, sedangkan sebuah alat 250 W menyala 1 jam per hari. Energi sehari adalah \(2(12)(5)+250(1)=370\,\text{Wh}=0,37\,\text{kWh}\). Selama 30 hari, energi menjadi 11,1 kWh. Dengan tarif hipotetis Rp1.500/kWh, biaya energi adalah Rp16.650 sebelum pajak atau biaya lain. Daya alat yang sama harus dikalikan jumlah unit, lalu jam harian, lalu jumlah hari.

---

# BAB 3 — MEDAN MAGNETIK DAN GAYA LORENTZ

## 3.1 Medan magnet dan arah garis medan

Medan magnet adalah besaran vektor yang menggambarkan pengaruh magnetik di ruang. Di luar magnet batang, garis medan konvensional keluar dari kutub utara dan masuk ke kutub selatan; garis medan membentuk lintasan tertutup. Di sekitar kawat lurus berarus, garis medan berupa lingkaran konsentris yang pusatnya berada pada kawat.

Arah medan di sekitar kawat lurus ditentukan dengan kaidah tangan kanan: ibu jari tangan kanan menunjuk arah arus konvensional, sedangkan lengkungan empat jari menunjukkan arah putaran medan magnet. Jika arah arus dibalik, arah medan ikut terbalik. Jarak titik dari kawat juga penting: medan semakin lemah ketika titik semakin jauh.

## 3.2 Gaya Lorentz pada kawat berarus

Kawat berarus yang berada dalam medan magnet dapat mengalami gaya. Besar gaya pada segmen kawat lurus dengan panjang \(\ell\), arus \(I\), dan medan \(B\) adalah

\[
F=B I\ell\sin\theta,
\]

dengan \(\theta\) sudut antara arah arus dan arah medan magnet. Jika kawat tegak lurus medan, \(\sin90^\circ=1\) sehingga gaya maksimum. Jika kawat sejajar medan, \(\sin0^\circ=0\), sehingga tidak ada gaya magnet pada segmen ideal tersebut.

Untuk arah gaya pada kawat, gunakan kaidah tangan kanan untuk perkalian silang \(\vec F=I\vec\ell\times\vec B\): telunjuk menunjukkan arah arus konvensional, jari tengah arah medan, dan ibu jari arah gaya (dengan orientasi tangan yang tepat). Cara alternatif yang sering diajarkan adalah aturan telapak tangan kanan. Yang terpenting adalah konsisten dengan definisi sumbu dan arah panah pada gambar.

### Membaca arah pada bidang dua dimensi

- Simbol **titik dalam lingkaran** \((\odot)\) berarti vektor keluar bidang kertas, seolah ujung anak panah mengarah ke pengamat.
- Simbol **silang dalam lingkaran** \((\otimes)\) berarti vektor masuk bidang kertas, seolah ekor anak panah menjauhi pengamat.
- Jika kutub utara berada di kiri dan selatan di kanan celah magnet, arah medan di celah adalah dari utara ke selatan, yaitu kiri ke kanan.
- Tentukan arah arus terlebih dahulu; jangan menggunakan arah gerak elektron tanpa membaliknya menjadi arus konvensional.

## 3.3 Arah gaya Lorentz dalam koordinat tiga dimensi

Dalam sistem koordinat tangan kanan, \(+X\times+Y=+Z\), \(+Y\times+Z=+X\), dan \(+Z\times+X=+Y\). Membalik urutan perkalian silang membalik tanda: \(\vec a\times\vec b=-(\vec b\times\vec a)\). Jika salah satu vektor arahnya negatif, tandanya juga harus ikut diperhitungkan.

Untuk kawat berarus, arah gaya mengikuti \(\vec F=I\vec\ell\times\vec B\). Contohnya, arus menuju \(+X\) dan medan menuju \(+Y\) menghasilkan gaya ke \(+Z\). Bila medan diubah menjadi \(-Y\), gaya menjadi \(-Z\). Cara paling aman adalah menuliskan pasangan sumbu dan menerapkan aturan siklik, bukan menghafal dari gambar yang orientasinya berubah.

## 3.4 Medan magnet oleh kawat lurus panjang

Untuk kawat lurus sangat panjang dengan arus \(I\), besar medan magnet pada jarak tegak lurus \(r\) adalah

\[
B=\frac{\mu_0 I}{2\pi r}.
\]

Medan sebanding dengan arus dan berbanding terbalik dengan jarak. Jika arus menjadi dua kali, medan menjadi dua kali; jika jarak menjadi dua kali, medan menjadi setengah. Arah ditentukan kaidah tangan kanan. Persamaan mengasumsikan kawat cukup panjang dibanding jarak titik pengamatan dan medium sekitar mendekati udara/vakum.

Saat ada beberapa kawat, medan total merupakan penjumlahan vektor. Medan yang searah dijumlahkan dan yang berlawanan dikurangkan. Pastikan titik pengamatan berada di sisi kawat yang mana sebelum menentukan arah.

## 3.5 Medan magnet di pusat busur setengah lingkaran

Untuk kawat berbentuk busur lingkaran berjari-jari \(R\), dengan sudut pusat \(\phi\) dalam radian, medan di pusat busur adalah

\[
B=\frac{\mu_0 I\phi}{4\pi R}.
\]

Untuk setengah lingkaran, \(\phi=\pi\), sehingga

\[
B=\frac{\mu_0 I}{4R}.
\]

Arah medan tegak lurus bidang busur dan ditentukan dengan kaidah tangan kanan: lengkungkan jari mengikuti arah arus pada busur, ibu jari menunjukkan arah medan di pusat. Untuk satu lingkaran penuh, medan di pusat adalah \(\mu_0 I/(2R)\); setengah lingkaran menghasilkan setengah dari nilai tersebut jika jari-jari dan arus sama. Bila ada segmen kawat radial yang menuju/menjauhi pusat, kontribusi segmen ideal itu nol di pusat karena arah elemen arus sejajar garis dari elemen ke pusat.

---

## 3.6 Contoh hitungan medan magnet dan gaya

**Contoh A — gaya pada kawat.** Kawat sepanjang 0,40 m dialiri arus 2,5 A tegak lurus medan 0,30 T. Gaya magnetiknya

\[
F=BI\ell=0,30(2,5)(0,40)=0,30\,\text{N}.
\]

Jika kawat membentuk sudut 30° terhadap medan, gaya menjadi \(BI\ell\sin30^\circ=0,15\,\text{N}\). Sudut diukur antara arah arus dan arah medan, bukan antara kawat dan bidang gambar.

**Contoh B — kawat lurus panjang.** Arus 5 A mengalir pada kawat lurus panjang. Medan pada titik berjarak 2,0 cm adalah

\[
B=\frac{\mu_0I}{2\pi r}=\frac{(4\pi\times10^{-7})(5)}{2\pi(0,020)}=5,0\times10^{-5}\,\text{T}.
\]

Jika jarak menjadi dua kali dengan arus tetap, medan menjadi setengah. Arah medan ditentukan dengan ibu jari searah arus dan lengkungan jari menunjukkan arah garis medan.

**Contoh C — busur setengah lingkaran.** Kawat berbentuk busur 180° berjari-jari 0,080 m membawa arus 4 A. Medan di pusat busur ideal adalah

\[
B=\frac{\mu_0I}{4R}=1,57\times10^{-5}\,\text{T}.
\]

Arah keluar bidang untuk arus berlawanan arah jarum jam jika dilihat dari depan bidang busur, dan masuk bidang untuk arah arus searah jarum jam. Bagian kawat radial yang tepat menuju atau menjauhi pusat tidak memberi kontribusi medan tangensial di pusat pada model ideal.

---

# BAB 4 — INDUKSI ELEKTROMAGNETIK DAN TRANSFORMATOR

## 4.1 Fluks magnetik

Fluks magnetik menyatakan banyaknya medan magnet yang menembus suatu luas secara tegak lurus efektif. Untuk medan seragam pada bidang datar:

\[
\Phi_B=BA\cos\theta,
\]

dengan \(\theta\) sudut antara medan magnet dan garis normal (vektor tegak lurus) bidang. Jika medan tegak lurus bidang, sudut terhadap normal adalah nol dan fluks maksimum. Jika medan sejajar bidang, sudut terhadap normal 90° dan fluks nol. Satuan fluks adalah weber (Wb), setara tesla meter persegi.

Fluks dapat berubah karena besar medan berubah, luas loop berubah, atau orientasi loop terhadap medan berubah. Gerak magnet mendekati kumparan bukan satu-satunya cara menghasilkan induksi; yang penting adalah perubahan fluks magnetik yang menembus rangkaian.

## 4.2 Hukum Faraday dan Hukum Lenz

Hukum Faraday menyatakan bahwa besar GGL induksi sebanding dengan laju perubahan fluks magnetik dan jumlah lilitan:

\[
\mathcal E=-N\frac{\Delta\Phi_B}{\Delta t}
\]

untuk perubahan rata-rata pada selang waktu tertentu, atau \(\mathcal E=-N\,d\Phi_B/dt\) untuk perubahan sesaat. Tanda negatif menunjukkan arah menurut Hukum Lenz, bukan nilai negatif yang berarti “besar GGL negatif”. Besar GGL adalah nilai mutlak dari ruas kanan.

**Hukum Lenz** menyatakan arus induksi menghasilkan medan magnet yang menentang perubahan fluks yang menyebabkannya. Perhatikan kata *perubahan*: arus induksi menentang pertambahan fluks dengan menghasilkan medan yang berlawanan, tetapi menentang pengurangan fluks dengan menghasilkan medan yang searah fluks awal. Hukum Lenz merupakan bentuk kekekalan energi; jika arus induksi justru memperkuat perubahan tanpa masukan energi, energi akan muncul tanpa sumber.

Jika fluks diberikan sebagai fungsi waktu, misalnya \(\Phi_B(t)=at^2+bt+c\), turunkan terhadap waktu:

\[
\frac{d\Phi_B}{dt}=2at+b.
\]

Lalu gunakan \(\mathcal E=-N(2at+b)\). Jika kumparan memiliki hambatan total \(R\) dan rangkaian tertutup, besar arus induksi sesaat adalah

\[
I=\frac{|\mathcal E|}{R}.
\]

Jangan mengalikan lagi dengan jumlah lilitan jika persamaan fluks yang diberikan sudah didefinisikan sebagai fluks per lilitan? Periksa makna data: pada bentuk standar, \(\Phi_B\) adalah fluks melalui satu lilitan dan faktor \(N\) harus dikalikan. Jika soal secara eksplisit memberi *tautan fluks* \(N\Phi_B\), jangan mengalikan \(N\) untuk kedua kalinya.

## 4.3 Faktor yang memengaruhi GGL induksi

GGL induksi meningkat jika jumlah lilitan lebih banyak atau perubahan fluks per satuan waktu lebih cepat. Perubahan fluks dapat dipercepat dengan menggerakkan magnet lebih cepat relatif terhadap kumparan, memperbesar kuat medan magnet, memperbesar luas efektif kumparan, atau mengubah orientasi lebih cepat. Faktor-faktor tersebut bekerja melalui laju perubahan fluks; tidak semua faktor berdiri sendiri pada setiap desain alat.

Kumparan yang lebih banyak lilitan tidak otomatis selalu menghasilkan arus lebih besar. GGL dapat meningkat, tetapi hambatan kawat kumparan juga dapat berubah. Arus ditentukan oleh GGL dan hambatan total rangkaian. Dalam soal yang menyatakan hambatan tetap, barulah perbandingan arus sebanding dengan perbandingan GGL.

## 4.4 Kawat bergerak dalam medan magnet dan gaya penghambat

Batang konduktor panjang \(\ell\) yang bergerak dengan kecepatan \(v\) tegak lurus medan homogen \(B\) dapat mengalami GGL gerak:

\[
\mathcal E=B\ell v.
\]

Jika batang menjadi bagian dari rangkaian tertutup dengan hambatan total \(R\), arus induksi besarnya

\[
I=\frac{B\ell v}{R}.
\]

Arus tersebut berada dalam medan magnet dan menimbulkan gaya pada batang. Untuk geometri tegak lurus:

\[
F_B=B I\ell=\frac{B^2\ell^2v}{R}.
\]

Menurut Hukum Lenz, gaya magnetik pada batang bergerak menentang gerak relatif yang menyebabkan perubahan fluks. Karena itu, gaya ini merupakan gaya penghambat. Ketika batang ditarik ke kanan, gaya magnetik induksi pada batang mengarah ke kiri; ketika batang digerakkan ke kiri, arahnya berbalik ke kanan, dengan asumsi susunan medan dan rangkaian yang sama. Energi mekanik yang digunakan untuk menarik batang berubah menjadi energi listrik dan akhirnya panas pada hambatan.

Rumus \(F=B I\ell\) adalah gaya magnet pada kawat berarus. Rumus \(\mathcal E=B\ell v\) adalah GGL gerak. Keduanya saling berkaitan dalam situasi batang bergerak, tetapi bukan persamaan yang dapat saling menggantikan.

## 4.5 Transformator ideal

Transformator memindahkan energi listrik AC dari kumparan primer ke kumparan sekunder melalui perubahan fluks magnetik bersama pada inti. Untuk transformator ideal:

\[
\frac{V_s}{V_p}=\frac{N_s}{N_p},\qquad \frac{I_s}{I_p}=\frac{N_p}{N_s},\qquad V_pI_p=V_sI_s.
\]

Indeks \(p\) menunjukkan primer dan \(s\) sekunder. Transformator **step-up** memiliki \(N_s>N_p\), sehingga tegangan sekunder lebih besar dan arus sekunder lebih kecil. Transformator **step-down** memiliki \(N_s<N_p\), sehingga tegangan sekunder lebih kecil dan arus sekunder lebih besar. Pada transformator ideal, daya masuk sama dengan daya keluar; transformator nyata memiliki rugi-rugi sehingga daya keluar lebih kecil.

Jika jumlah lilitan primer bertambah sementara tegangan sumber dan lilitan sekunder tetap, tegangan sekunder ideal menurun. Jika jumlah lilitan sekunder bertambah sementara primer dan sumber tetap, tegangan sekunder meningkat. Terang lampu sekunder dipengaruhi daya yang diterima lampu, bukan jumlah lilitan secara terpisah; perubahan tegangan mengubah arus dan daya sesuai karakteristik beban.

Transformator membutuhkan fluks yang berubah terhadap waktu. Sumber DC ideal yang telah mencapai keadaan tunak tidak menghasilkan perubahan fluks periodik sehingga tidak dapat menjalankan transformator biasa secara terus-menerus. Transformator dirancang untuk arus bolak-balik atau sinyal berubah waktu.

## 4.6 Pembaca kartu magnetik: prinsip induksi

Pada sistem pembaca kartu magnetik konvensional, jalur magnetik pada kartu menyimpan pola magnetisasi yang mewakili data. Ketika kartu digesek melewati kepala baca, perubahan pola medan magnet yang melewati inti dan kumparan kepala baca menyebabkan perubahan fluks. Menurut Hukum Faraday, perubahan fluks menghasilkan GGL induksi; sinyal listrik yang timbul kemudian diperkuat dan diproses oleh rangkaian elektronik.

Kecepatan gesek memengaruhi laju perubahan fluks. Jika pola magnetik yang sama melewati kepala baca lebih cepat, perubahan fluks per satuan waktu cenderung lebih besar sehingga amplitudo GGL induksi meningkat, selama faktor lain seperti jarak, orientasi, pola magnetisasi, dan respons sistem tetap. Terlalu lambat dapat menghasilkan sinyal kecil; terlalu cepat dapat melampaui batas mekanik atau kemampuan pemrosesan. Kecepatan bukan satu-satunya faktor, tetapi dalam model sederhana menjadi faktor utama yang ditanyakan.

Kepala baca memakai kumparan untuk mengubah perubahan fluks menjadi sinyal tegangan. Inti feromagnetik lunak membantu menyalurkan dan memusatkan fluks magnet melalui jalur magnetik dengan permeabilitas relatif tinggi serta mudah dimagnetisasi dan didemagnetisasi. Inti lunak berbeda dari magnet permanen: inti tidak dimaksudkan untuk mempertahankan magnetisasi kuat setelah medan luar hilang.

Arah sinyal/arus induksi ditentukan Hukum Lenz. Arus induksi membentuk medan yang menentang perubahan fluks yang melaluinya. Jika fluks ke arah tertentu bertambah, medan induksi mengarah berlawanan; jika fluks ke arah tertentu berkurang, medan induksi mengarah searah untuk mempertahankannya. Arah arus pada kumparan memerlukan orientasi lilitan dan arah pandang yang jelas; tanpa diagram terminal dan arah lilitan, jawaban “searah jarum jam” atau “berlawanan arah jarum jam” tidak dapat dipastikan.

Untuk perubahan fluks rata-rata, GGL rata-rata adalah

\[
|\mathcal E_{rata}|=N\frac{|\Delta\Phi_B|}{\Delta t}.
\]

Jika sinyal yang dibaca berubah beberapa kali, GGL sesaat dapat berubah tanda mengikuti arah perubahan fluks. Besar GGL rata-rata pada selang waktu ditentukan perubahan bersih fluks pada awal dan akhir selang, bukan sekadar nilai puncak tanpa informasi waktu.

---

## 4.7 Contoh hitungan induksi dan transformator

**Contoh A — Hukum Faraday.** Kumparan 75 lilitan mengalami perubahan fluks per lilitan dari 0,003 Wb menjadi 0,009 Wb dalam 0,015 s. Besar GGL rata-rata adalah

\[
|\mathcal E|=N\frac{|\Delta\Phi|}{\Delta t}=75\frac{0,006}{0,015}=30\,\text{V}.
\]

Jika hambatan total kumparan 15 Ω dan induktansi diri diabaikan, besar arus induksi sesaat menurut model resistif sederhana adalah 2 A. Hukum Lenz tetap diperlukan untuk menetapkan arah arus, sedangkan besar GGL berasal dari laju perubahan fluks.

**Contoh B — batang bergerak.** Batang sepanjang 0,40 m bergerak dengan kecepatan 3,0 m/s tegak lurus medan 0,50 T. GGL gerak adalah \(\mathcal E= B\ell v=0,60\,\text{V}\). Jika rangkaian tertutup memiliki hambatan 3,0 Ω, arusnya 0,20 A. Gaya magnet pada batang \(F=BI\ell=0,040\,\text{N}\) dan arahnya menentang gerak batang.

**Contoh C — transformator.** Transformator ideal memiliki \(V_p=180\,\text{V}\), \(N_p=750\), dan \(N_s=250\). Tegangan sekunder adalah \(V_s=180(250/750)=60\,\text{V}\). Karena jumlah lilitan sekunder lebih kecil, transformator bertipe step-down. Pada beban lampu yang sama, penurunan tegangan sekunder membuat daya lampu menurun.

---

# BAB 5 — RANGKAIAN ARUS BOLAK-BALIK (AC)

## 5.1 Besaran pada tegangan sinusoidal

Tegangan AC sinusoidal dapat ditulis

\[
v(t)=V_m\sin(\omega t+\phi),
\]

dengan \(V_m\) tegangan maksimum (amplitudo), \(\omega\) frekuensi sudut dalam rad/s, \(\phi\) fase awal, dan \(t\) waktu. Hubungan frekuensi dan periode:

\[
\omega=2\pi f,\qquad f=\frac{1}{T}.
\]

Tegangan efektif (RMS) untuk gelombang sinus adalah

\[
V_{rms}=\frac{V_m}{\sqrt2},\qquad V_m=\sqrt2\,V_{rms}.
\]

Arus sinusoidal juga memiliki hubungan \(I_{rms}=I_m/\sqrt2\). Nilai RMS adalah nilai DC ekuivalen yang menghasilkan daya rata-rata sama pada resistor yang sama. Jangan menyamakan tegangan maksimum dengan tegangan efektif.

## 5.2 Membaca osiloskop

Osiloskop menampilkan tegangan terhadap waktu. Skala vertikal menyatakan volt per divisi (V/div), sedangkan skala horizontal menyatakan waktu per divisi (s/div, ms/div, atau \(\mu\)s/div). Jika puncak gelombang berjarak \(n_v\) divisi dari garis nol, maka

\[
V_m=n_v\times(\text{V/div}).
\]

Jika satu periode penuh menempati \(n_t\) divisi horizontal, maka

\[
T=n_t\times(\text{s/div}),\qquad f=\frac1T.
\]

Jangan memakai jarak puncak-ke-lembah sebagai amplitudo. Jarak puncak-ke-lembah adalah tegangan puncak-ke-puncak \(V_{pp}=2V_m\) untuk sinus simetris terhadap nol. Periksa apakah titik nol berada di tengah gelombang atau apakah gambar menunjukkan puncak ke puncak.

## 5.3 Reaktansi induktif dan kapasitif

Induktor menentang perubahan arus. Pada AC sinusoidal, reaktansi induktif:

\[
X_L=\omega L=2\pi fL.
\]

Semakin tinggi frekuensi atau induktansi, semakin besar reaktansi induktif. Kapasitor menentang perubahan tegangan dan memiliki reaktansi kapasitif:

\[
X_C=\frac{1}{\omega C}=\frac{1}{2\pi fC}.
\]

Semakin tinggi frekuensi atau kapasitansi, semakin kecil reaktansi kapasitif. Keduanya memiliki satuan ohm, tetapi ketergantungannya terhadap frekuensi berlawanan.

## 5.4 Impedansi rangkaian seri RLC

Impedansi adalah ukuran total oposisi rangkaian terhadap arus AC, mencakup hambatan dan pengaruh reaktansi. Untuk RLC seri ideal:

\[
Z=\sqrt{R^2+(X_L-X_C)^2}.
\]

Arus maksimum dan arus efektif masing-masing memenuhi

\[
I_m=\frac{V_m}{Z},\qquad I_{rms}=\frac{V_{rms}}{Z}.
\]

Gunakan pasangan besaran yang konsisten: maksimum dengan maksimum, RMS dengan RMS. Jangan mencampur tegangan maksimum dengan arus efektif dalam satu persamaan Ohm.

Tegangan resistor sefase dengan arus, sehingga

\[
V_R=IR.
\]

Jika menggunakan nilai RMS, gunakan \(I_{rms}\) dan hasil \(V_{R,rms}\). Jika menggunakan nilai maksimum, gunakan \(I_m\) dan hasil \(V_{R,m}\). Tegangan pada induktor dan kapasitor tidak sefase dengan arus dan tidak boleh dijumlahkan secara aritmetika biasa dalam rangkaian seri; penjumlahan fasor menghasilkan bentuk impedansi di atas.

## 5.5 Resonansi seri RLC

Resonansi seri terjadi saat reaktansi induktif sama dengan reaktansi kapasitif:

\[
X_L=X_C.
\]

Dengan \(\omega_0=2\pi f_0\), kondisi tersebut memberikan

\[
\omega_0L=\frac{1}{\omega_0C},\qquad \omega_0=\frac{1}{\sqrt{LC}},\qquad f_0=\frac{1}{2\pi\sqrt{LC}}.
\]

Pada resonansi ideal, reaktansi total nol sehingga impedansi seri menjadi minimum dan sama dengan \(R\). Arus rangkaian menjadi maksimum untuk tegangan sumber tetap. Resonansi tidak berarti tegangan pada L dan C masing-masing nol; keduanya dapat besar dan berlawanan fase sehingga saling meniadakan secara fasor.

### Ringkasan hubungan frekuensi

| Kondisi | Pengaruh frekuensi |
|---|---|
| \(X_L=2\pi fL\) | Naik jika \(f\) naik |
| \(X_C=1/(2\pi fC)\) | Turun jika \(f\) naik |
| Resonansi seri | Terjadi pada \(f_0=1/(2\pi\sqrt{LC})\) |
| \(Z\) seri RLC | Minimum saat \(X_L=X_C\) |

---

## 5.6 Contoh membaca osiloskop dan menganalisis RLC

**Contoh A — osiloskop.** Puncak gelombang berada 3 divisi di atas garis nol dengan skala 4 V/div. Maka \(V_m=3(4)=12\,\text{V}\) dan untuk sinus \(V_{rms}=12/\sqrt2=8,49\,\text{V}\). Jika satu periode penuh menempati 6 divisi pada skala 0,25 ms/div, periodenya 1,50 ms dan frekuensinya sekitar 667 Hz. Jangan menggunakan jarak puncak-ke-lembah sebagai amplitudo.

**Contoh B — impedansi seri RLC.** Rangkaian memiliki R=25 Ω, L=0,10 H, C=150 μF, dan frekuensi 50 Hz. Reaktansinya adalah \(X_L=2\pi fL=31,42\,\Omega\) dan \(X_C=1/(2\pi fC)=21,22\,\Omega\). Selisih reaktansi 10,20 Ω, sehingga

\[
Z=\sqrt{25^2+(31,42-21,22)^2}\approx27,00\,\Omega.
\]

Jika tegangan maksimum sumber 54 V, arus maksimumnya sekitar \(I_m=54/27=2,00\,\text{A}\). Tegangan maksimum dipasangkan dengan arus maksimum; jika soal memberi tegangan RMS, gunakan arus RMS.

**Contoh C — resonansi.** Dengan L=0,10 H dan C=150 μF, frekuensi resonansi adalah

\[
f_0=\frac{1}{2\pi\sqrt{LC}}\approx41,1\,\text{Hz}.
\]

Pada frekuensi ini \(X_L=X_C\), impedansi seri minimum dan sama dengan R. Di bawah frekuensi resonansi, reaktansi kapasitif lebih besar; di atasnya, reaktansi induktif lebih besar.

---

# Strategi pemecahan soal dan kesalahan yang harus dihindari

## A. Soal perbandingan

Jika hanya satu faktor berubah, gunakan perbandingan. Untuk Coulomb, ingat kuadrat jarak. Untuk kapasitor keping, ingat luas berbanding lurus dan jarak berbanding terbalik. Untuk kawat lurus, medan sebanding arus dan berbanding terbalik jarak. Untuk induksi, bandingkan laju perubahan fluks dan jumlah lilitan.

## B. Soal rangkaian

Gambar ulang rangkaian dengan simpul yang jelas. Dua komponen paralel harus mempunyai dua simpul ujung yang sama; dua komponen seri berada pada satu jalur tanpa percabangan di antara keduanya. Reduksi dari kelompok paling sederhana, simpan nilai ekuivalen, lalu kembali ke komponen asal untuk menentukan arus, tegangan, atau daya masing-masing.

## C. Soal arah

Tuliskan tiga data sebelum menggunakan tangan kanan: arah arus konvensional, arah medan magnet, dan orientasi sumbu/bidang. Untuk Hukum Lenz, jangan langsung menyebut arah arus; tentukan dahulu apakah fluks bertambah atau berkurang, tentukan medan induksi yang menentang perubahan itu, baru tentukan arah arus dari orientasi kumparan.

## D. Soal osiloskop

Baca skala pada gambar, hitung divisi, lalu ubah ke satuan dasar. Untuk amplitudo gunakan jarak dari garis nol ke puncak, bukan seluruh tinggi gelombang. Untuk frekuensi, ukur satu periode penuh, bukan setengah periode.

## E. Pemeriksaan dimensi

- Hukum Coulomb: \(kq^2/r^2\) harus bersatuan newton.
- Medan listrik: \(F/q\) bersatuan N/C.
- Kapasitansi: \(Q/V\) bersatuan farad.
- Energi listrik: watt × sekon menghasilkan joule; kW × jam menghasilkan kWh.
- Gaya magnet kawat: T × A × m menghasilkan newton.
- Fluks magnetik: T × m² menghasilkan weber.
- GGL induksi: weber/sekon menghasilkan volt.
- Impedansi: semua suku di dalam akar harus bersatuan \(\Omega^2\), sehingga \(Z\) bersatuan ohm.

---

# Peta cakupan kisi-kisi

| Nomor kisi-kisi | Materi dalam modul |
|---|---|
| 1–5 | §1.6 Petir: pemisahan muatan, induksi bumi, ionisasi, leader–streamer, guntur |
| 6–7 | §1.2 Hukum Coulomb dan perubahan jarak |
| 8 | §1.4 Kapasitor keping sejajar |
| 9 | §1.5 Susunan kapasitor |
| 10 | §1.3 Titik medan listrik nol |
| 11 | §2.2 Terang lampu pada rangkaian campuran |
| 12 | §2.3 Pembagi tegangan |
| 13 | §2.4 Hukum Kirchhoff II |
| 14–15 | §2.5 Energi dan biaya listrik |
| 16–17 | §3.2–3.3 Arah gaya Lorentz 2D dan 3D |
| 18–19 | §3.4–3.5 Medan magnet kawat lurus dan busur setengah lingkaran |
| 20–22 | §4.1–4.4 GGL induksi, Faraday, Lenz, kawat bergerak |
| 23–24 | §4.5 Transformator ideal |
| 25–30 | §5.1–5.5 Rangkaian AC, osiloskop, RLC dan resonansi |
| 31–35 | §4.6 Pembaca kartu magnetik |

---

# Referensi utama dan pengayaan

1. OpenStax, *College Physics 2e*, Bab 18: Electric Charge and Electric Field. https://openstax.org/books/college-physics-2e/pages/18-introduction-to-electric-charge-and-electric-field
2. OpenStax, *College Physics 2e*, §19.5 Capacitors and Dielectrics serta §19.6 Capacitors in Series and Parallel. https://openstax.org/books/college-physics-2e/pages/19-5-capacitors-and-dielectrics
3. OpenStax, *College Physics 2e*, Bab 20–21: Current, Ohm’s Law, Electric Power, Series/Parallel Circuits, dan Kirchhoff’s Rules. https://openstax.org/books/college-physics-2e/pages/20-introduction-to-electric-current-resistance-and-ohms-law dan https://openstax.org/books/college-physics-2e/pages/21-3-kirchhoffs-rules
4. OpenStax, *College Physics 2e*, Bab 22: Magnetic Fields and Magnetic Forces. https://openstax.org/books/college-physics-2e/pages/22-section-summary
5. OpenStax, *College Physics 2e*, Bab 23: Electromagnetic Induction, Faraday’s Law, Lenz’s Law, Motional EMF, Transformers, Reactance, dan RLC Series Circuits. https://openstax.org/books/college-physics-2e/pages/23-section-summary
6. National Oceanic and Atmospheric Administration (NOAA), JetStream, *The Lightning Process: Keeping in Step*. https://www.noaa.gov/jetstream/lightning/how-lightning-is-created/jetstream-max-lightning-process-keeping-in-step
7. National Weather Service, *Understanding Lightning: Initiation of a Stepped Leader*, *Making Connection With the Ground*, dan *Return Stroke*. https://www.weather.gov/safety/lightning-science-initiation-stepped-leader ; https://www.weather.gov/safety/lightning-science-connection-ground ; https://www.weather.gov/safety/lightning-science-return-stroke

**Catatan batas sumber:** buku OpenStax membahas prinsip fisika umum secara rinci. Penjelasan urutan stepped leader dan upward streamer menggunakan sumber meteorologi NOAA/NWS. Kisi-kisi menyebut pembaca kartu magnetik beserta inti besi lunak, kumparan, Hukum Faraday, kecepatan gesek dan Hukum Lenz; rincian komponen pembaca kartu pada modul merupakan aplikasi prinsip induksi yang dijelaskan secara konseptual, bukan kutipan diagram rangkaian tertentu dari kisi-kisi.
