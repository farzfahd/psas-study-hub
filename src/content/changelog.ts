export type ChangeLogEntry = {
  id: string;
  date: string;
  time: string;
  title: string;
  summary: string;
  details: string[];
  tags: string[];
};

/**
 * Catatan perubahan publik aplikasi. Waktu ditulis dalam WIB (Asia/Jakarta)
 * agar pembaca memahami kapan data dan fitur terakhir diperbarui.
 */
export const CHANGELOG: readonly ChangeLogEntry[] = [
  {
    id: 'mat-tl-latex-grafik-2026-12-07',
    date: '7 Desember 2026',
    time: '15.20 WIB',
    title: 'Matematika Tingkat Lanjut: LaTeX dan grafik diperbaiki',
    summary: 'Notasi limit kini dirender lebih rapi dan grafik limit tersedia pada soal yang membutuhkannya.',
    details: [
      'Notasi lim_(x→a) pada materi dan soal dirender menggunakan KaTeX.',
      'Grafik limit Paket A, B, C, MOTS, dan HOTS ditampilkan sebelum pertanyaan.',
      'Label grafik membedakan limit kiri, limit kanan, lubang, dan nilai fungsi pada titik.',
      'Isi soal, opsi, kunci, dan pembahasan tidak diubah.',
    ],
    tags: ['Matematika Tingkat Lanjut', 'LaTeX', 'Grafik'],
  },
  {
    id: 'pkwu-latest-sources-2026-12-06',
    date: '6 Desember 2026',
    time: '23.20 WIB',
    title: 'PKWU diperbarui dengan sumber terbaru',
    summary: 'Materi dan bank soal PKWU terbaru menggantikan sumber sebelumnya.',
    details: [
      'Materi terbaru ditampilkan dalam 10 card bab lengkap, termasuk rumus, contoh, dan glosarium.',
      'Bank soal terbaru berisi 5 paket × 40 soal dengan opsi A–E sesuai sumber.',
      'Tabel stimulus soal dirender sebagai tabel terstruktur tepat sebelum pertanyaan.',
      'Kunci dan pembahasan tetap tersembunyi selama pengerjaan dan muncul setelah submit.',
    ],
    tags: ['PKWU', 'Sumber terbaru', 'Tabel stimulus'],
  },
  {
    id: 'pkwu-2026-12-05',
    date: '5 Desember 2026',
    time: '23.35 WIB',
    title: 'PKWU ditambahkan',
    summary: 'Modul PKWU Kelas XII terbaru kini tersedia sebagai materi, rumus, dan latihan.',
    details: [
      'Tersedia 40 card materi berdasarkan indikator PKWU dan bagian rumus tetap dapat dibaca utuh.',
      'Tersedia 5 paket latihan: tiga LOTS, MOTS, dan HOTS, masing-masing 40 soal.',
      'Sumber menggunakan empat opsi A–D sesuai modul PKWU; redaksi, kunci, dan pembahasan tidak diubah.',
      'Jadwal PKWU sekarang terhubung ke halaman mata pelajaran PKWU.',
    ],
    tags: ['PKWU', 'Materi terbaru', '40 indikator'],
  },
  {
    id: 'biologi-2026-12-05',
    date: '5 Desember 2026',
    time: '23.15 WIB',
    title: 'Biologi ditambahkan',
    summary: 'Modul Biologi XII terbaru kini tersedia sebagai materi dan latihan mandiri.',
    details: [
      'Tersedia 8 card materi dari enzim dan metabolisme hingga mutasi kromosom.',
      'Tersedia 5 paket latihan: tiga LOTS, MOTS, dan HOTS, masing-masing 40 soal.',
      'Kunci dan pembahasan tetap disembunyikan selama pengerjaan dan ditampilkan setelah submit.',
      'Tabel tabular dalam modul Biologi dirender sebagai tabel responsif tanpa mengubah isi sumber.',
      'Jadwal Biologi MPL sekarang terhubung ke halaman mata pelajaran Biologi.',
    ],
    tags: ['Biologi', 'Materi terbaru', '40 indikator'],
  },
  {
    id: 'kimia-seni-budaya-2026-12-03',
    date: '3 Desember 2026',
    time: '18.40 WIB',
    title: 'Kimia dan Seni Budaya ditambahkan',
    summary: 'Materi dan latihan terbaru untuk Kimia serta Seni Budaya kini tersedia.',
    details: [
      'Kimia memiliki 9 card materi, 5 paket latihan, dan 35 soal per paket.',
      'Seni Budaya (Seni Rupa) memiliki 4 card materi, 5 paket latihan, dan 40 soal per paket.',
      'Tabel materi dan tabel data soal Kimia ditampilkan sebagai tabel responsif.',
      'Diagram P–T pada soal Kimia ditampilkan sebagai media pendukung soal.',
      'Bank soal dan materi digunakan sesuai sumber terbaru tanpa mengubah redaksinya.',
    ],
    tags: ['Kimia', 'Seni Budaya', 'Materi terbaru'],
  },
  {
    id: 'sejarah-materi-mendalam-2026-12-03',
    date: '3 Desember 2026',
    time: '21.10 WIB',
    title: 'Materi Sejarah edisi mendalam diperbarui',
    summary:
      'Materi Sejarah Kelas XII Bab 1–2 terbaru kini menjadi sumber utama pada halaman Sejarah.',
    details: [
      'Materi mempertahankan isi sumber terbaru dan ditampilkan sebagai dua card bab yang lebih terarah.',
      'Tabel perbandingan pergolakan sosial dipertahankan dan dirender sebagai tabel responsif.',
      'Uraian kronologis, analisis sebab-akibat, pengayaan kisi-kisi, glosarium, dan referensi tetap tersedia.',
      'Bank soal Sejarah tidak diubah oleh pembaruan materi ini.',
    ],
    tags: ['Sejarah', 'Materi terbaru', 'Tabel'],
  },
  {
    id: 'question-supporting-content-2026-12-01',
    date: '1 Desember 2026',
    time: '21.02 WIB',
    title: 'Stimulus, tabel, dan diagram soal diperjelas',
    summary: 'Bahan pelengkap soal sekarang tampil terstruktur tepat sebelum pertanyaan terkait.',
    details: [
      'Stimulus teks Fisika ditampilkan sebagai panel bahan baca berdasarkan rentang nomor soal.',
      'Tabel data pada soal Fisika ditampilkan sebagai tabel responsif dengan header yang jelas.',
      'Diagram Fisika tetap ditampilkan sebagai media pendukung sebelum pertanyaan.',
      'Struktur pelengkap soal dipisahkan dari teks pertanyaan agar lebih mudah dipindai di mobile.',
    ],
    tags: ['Stimulus', 'Tabel', 'Diagram', 'Fisika'],
  },
  {
    id: 'physics-math-advanced-2026-12-01',
    date: '1 Desember 2026',
    time: '20.25 WIB',
    title: 'Paket Fisika dan Matematika Tingkat Lanjut diperbarui',
    summary:
      'Sumber terbaru dari folder Materi Soal New kini tersedia sebagai dua mata pelajaran terpisah.',
    details: [
      'Fisika memiliki 5 bab materi, 5 paket latihan, dan 35 soal per paket.',
      'Matematika Tingkat Lanjut memiliki 4 bab materi, 5 paket latihan, dan 35 soal per paket.',
      'Diagram SVG Fisika tampil langsung di atas soal yang menggunakannya.',
      'Jadwal Fisika MPL dan Matematika TL sekarang terhubung ke card latihan masing-masing.',
      'Soal, pembahasan, dan materi diambil dari dokumen terbaru tanpa membuat data pengganti.',
    ],
    tags: ['Fisika', 'Matematika Tingkat Lanjut', 'Materi Soal New'],
  },
  {
    id: 'schedule-labels-2026-12-01',
    date: '1 Desember 2026',
    time: '19.22 WIB',
    title: 'Jadwal kelas XII disesuaikan',
    summary:
      'Label jadwal dibuat sesuai istilah sekolah dan mapel yang tidak digunakan dihapus dari kalender.',
    details: [
      'PJOK pada jadwal ditampilkan sebagai Penjaskes dan terhubung ke modul PJOK.',
      'Sejarah pada jadwal ditampilkan sebagai Sejarah Umum dan terhubung ke modul Sejarah Indonesia.',
      'Ekonomi, Geografi, Sosiologi, Sejarah Lanjut, dan Informatika dihapus dari daftar jadwal.',
      'Mapel lain dalam sesi gabungan dipertahankan dengan label yang tersisa, seperti Fisika MPL, Kimia MPL, Biologi MPL, dan Matematika TL.',
    ],
    tags: ['Jadwal', 'Kelas XII', 'Penamaan mapel'],
  },
  {
    id: 'new-history-pjok-2026-12-01',
    date: '1 Desember 2026',
    time: '19.05 WIB',
    title: 'Materi dan latihan Sejarah serta PJOK ditambahkan',
    summary: 'Folder Materi Soal New kini terhubung ke direktori mata pelajaran dan latihan.',
    details: [
      'Sejarah Indonesia memiliki 2 card bab mendalam dan 5 paket latihan berisi 40 soal per paket.',
      'PJOK memiliki 4 card materi dan 5 paket latihan berisi 40 soal per paket.',
      'Materi PJOK dikonversi dari modul DOCX revisi 1 Desember 2026 dan pembahasan per opsi dipisahkan saat review hasil.',
      'Tidak ada jadwal ujian baru yang dibuat karena folder sumber belum memuat jadwal khusus Sejarah atau PJOK.',
    ],
    tags: ['Sejarah Indonesia', 'PJOK', 'Materi Soal New'],
  },
  {
    id: 'all-subject-explanation-format-2026-11-30',
    date: '30 November 2026',
    time: '21.40 WIB',
    title: 'Pembahasan semua mata pelajaran dirapikan',
    summary:
      'Format pembahasan sekarang lebih mudah dibaca untuk PAI, Pendidikan Pancasila, Bahasa Jawa, Matematika, dan Bahasa Indonesia.',
    details: [
      'Heading Markdown mentah seperti Pembahasan inti dan Analisis setiap opsi tidak lagi tampil sebagai teks tempelan.',
      'Analisis opsi ditampilkan sebagai card kecil per opsi ketika data sumber menyediakannya.',
      'Rumus dan notasi matematika tetap dirender melalui komponen RichText/LaTeX.',
      'Isi pembahasan tetap mengikuti data sumber; tidak ada pembahasan baru yang dibuat oleh aplikasi.',
    ],
    tags: ['Semua mapel', 'Pembahasan', 'Aksesibilitas'],
  },
  {
    id: 'bindo-inline-stimulus-2026-11-30',
    date: '30 November 2026',
    time: '19.40 WIB',
    title: 'Stimulus Bahasa Indonesia dipindah ke area soal',
    summary:
      'Stimulus sekarang tampil tepat di atas pertanyaan yang menggunakannya agar alur latihan lebih mudah.',
    details: [
      'Infografis dan teks stimulus tidak lagi dikumpulkan di halaman terpisah.',
      'Stimulus otomatis mengikuti paket dan nomor soal yang sedang dibuka.',
      'Card materi Bahasa Indonesia tetap tersedia di halaman mata pelajaran.',
    ],
    tags: ['Bahasa Indonesia', 'Stimulus', 'Latihan'],
  },
  {
    id: 'review-explanation-filter-2026-11-30',
    date: '30 November 2026',
    time: '19.35 WIB',
    title: 'Pembahasan hasil dibuat lebih terbaca',
    summary:
      'Pembahasan per soal kini dipisahkan menjadi inti dan alasan tiap opsi, dengan filter status jawaban.',
    details: [
      'Teks pembahasan Bahasa Indonesia tidak lagi menempelkan alasan semua opsi dalam satu paragraf panjang.',
      'Alasan setiap opsi ditampilkan dalam panel terpisah dengan penanda jawaban benar atau bukan jawaban benar.',
      'Hasil dapat difilter berdasarkan Semua, Benar, Salah, atau Kosong beserta jumlah soalnya.',
      'Kesalahan build akibat audit.json yang terunggah tidak utuh sudah diperbaiki di repository.',
    ],
    tags: ['Pembahasan', 'Filter hasil', 'Perbaikan build'],
  },
  {
    id: 'bindo-stimulus-2026-11-30',
    date: '30 November 2026',
    time: '19.07 WIB',
    title: 'Bahasa Indonesia ditambahkan',
    summary: 'Mapel Bahasa Indonesia kini memiliki bank soal dan ruang khusus stimulus.',
    details: [
      'Tersedia 5 paket dengan 40 soal per paket: Paket A, B, C, MOTS, dan HOTS.',
      'Lima infografis dan 35 teks stimulus ditampilkan terpisah dari pertanyaan.',
      'Setiap stimulus mencantumkan paket dan nomor soal yang menggunakannya.',
    ],
    tags: ['Bahasa Indonesia', 'Stimulus', 'Infografis'],
  },
  {
    id: 'latex-rendering-2026-11-30',
    date: '30 November 2026',
    time: '17.07 WIB',
    title: 'Rumus dibuat lebih mudah dibaca',
    summary: 'Soal dan materi yang memuat notasi matematika sekarang dirender dengan LaTeX/KaTeX.',
    details: [
      'Rumus inline seperti √41, ⅓×64×3, C(7,2), x², dan simbol himpunan ditampilkan dengan format matematika.',
      'Delimiter LaTeX \\( … \\) dan $ … $ tetap didukung untuk materi serta sumber baru seperti Fisika dan Kimia.',
      'Rendering diterapkan pada teks soal, pilihan jawaban, pembahasan, paragraf, daftar, dan tabel tanpa mengubah data sumber.',
    ],
    tags: ['LaTeX', 'Matematika', 'Fisika', 'Kimia'],
  },
  {
    id: 'math-new-2026-11-30',
    date: '30 November 2026',
    time: '16.38 WIB',
    title: 'Bank soal Matematika diperbarui',
    summary: 'Sumber terbaru dari folder New Math sudah digunakan di aplikasi.',
    details: [
      'Paket A, B, C, MOTS, dan HOTS masing-masing memuat 35 soal: 25 PG dan 10 PGK.',
      'Kunci jawaban dan pembahasan dibaca dari dokumen sumber terbaru tanpa menulis ulang redaksi soal.',
      'Parser Markdown baru memastikan opsi, jawaban, indikator, dan pembahasan masuk ke model soal aplikasi.',
    ],
    tags: ['Matematika Wajib', 'Bank soal', 'New Math'],
  },
  {
    id: 'navigation-mapel-2026-11-30',
    date: '30 November 2026',
    time: '16.20 WIB',
    title: 'Navigasi belajar disederhanakan',
    summary: 'Mapel menjadi satu pintu untuk materi, indikator, dan latihan.',
    details: [
      'Tab Materi yang duplikatif dihapus dari navbar.',
      'Halaman Mapel tetap menyediakan card topik materi dan detail pembahasan.',
      'Rute lama /materi tetap aman dan diarahkan ke direktori Mapel.',
    ],
    tags: ['Navigasi', 'Mapel', 'UX'],
  },
  {
    id: 'schedule-home-2026-11-29',
    date: '29 November 2026',
    time: '19.07 WIB',
    title: 'Kalender ujian kelas XII ditambahkan',
    summary: 'Beranda sekarang menyesuaikan mapel dan latihan dengan jadwal ujian terdekat.',
    details: [
      'Kalender kelas XII memakai jadwal Pendidikan Agama sampai Bahasa Jawa.',
      'Beranda menampilkan kalender di bagian atas dan maksimal dua mapel sesuai konteks waktu.',
      'Mapel lain tetap dapat diakses dari direktori Mapel dan Latihan.',
    ],
    tags: ['Kalender', 'Beranda', 'Jadwal PSAS'],
  },
];

export const LATEST_CHANGE = CHANGELOG[0]!;

