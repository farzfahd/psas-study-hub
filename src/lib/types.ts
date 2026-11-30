Warning: truncated output (original token count: 1257)
Total output lines: 174

/**
 * Model data untuk website latihan PSAS PAI.
 *
 * Sumber kebenaran soal: `question_bank.json` di root proyek.
 * Jangan membuat data soal pengganti; jika validasi gagal, tampilkan error.
 */

export type PackageId = 'A' | 'B' | 'C' | 'MOTS' | 'HOTS';
export type CorePackageId = 'A' | 'B' | 'C';
export const PACKAGE_IDS: readonly CorePackageId[] = ['A', 'B', 'C'] as const;
export const ALL_PA…1057 tokens truncated…r kisi-kisi yang dicakup kelompok ini. */
  indicatorRange: [number, number];
  sections: MateriSection[];
  /** Catatan verifikasi atau batas pembahasan dari MATERI_RINGKAS.md. */
  note?: { label: string; text: string };
  /** Baris rujukan teks bebas dari MATERI_RINGKAS.md. */
  references: string[];
  /** ID sumber register untuk ditampilkan sebagai kartu sumber. */
  sourceIds: string[];
}

