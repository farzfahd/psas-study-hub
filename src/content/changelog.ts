Warning: truncated output (original token count: 1185)
Total output lines: 113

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
    id: 'bindo-inline-stimulus-202…985 tokens truncated…al ujian terdekat.',
    details: [
      'Kalender kelas XII memakai jadwal Pendidikan Agama sampai Bahasa Jawa.',
      'Beranda menampilkan kalender di bagian atas dan maksimal dua mapel sesuai konteks waktu.',
      'Mapel lain tetap dapat diakses dari direktori Mapel dan Latihan.',
    ],
    tags: ['Kalender', 'Beranda', 'Jadwal PSAS'],
  },
];

export const LATEST_CHANGE = CHANGELOG[0]!;

