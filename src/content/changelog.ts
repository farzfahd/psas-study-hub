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

