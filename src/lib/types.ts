/**
 * Model data untuk website latihan PSAS PAI.
 *
 * Sumber kebenaran soal: `question_bank.json` di root proyek.
 * Jangan membuat data soal pengganti; jika validasi gagal, tampilkan error.
 */

export type PackageId = 'A' | 'B' | 'C' | 'MOTS' | 'HOTS';
export type CorePackageId = 'A' | 'B' | 'C';
export const PACKAGE_IDS: readonly CorePackageId[] = ['A', 'B', 'C'] as const;
export const ALL_PACKAGE_IDS: readonly PackageId[] = ['A', 'B', 'C', 'MOTS', 'HOTS'] as const;

export type OptionId = 'A' | 'B' | 'C' | 'D' | 'E';
export const OPTION_IDS: readonly OptionId[] = ['A', 'B', 'C', 'D', 'E'] as const;

export type Difficulty = 'Mudah' | 'Sedang' | 'Sulit';

export interface QuestionOption {
  id: OptionId;
  text: string;
}

export type QuestionType = 'single_choice' | 'multiple_choice';
export type QuestionAnswer = OptionId | OptionId[];

export interface Question {
  subjectId?: string;
  id: string;
  package: PackageId;
  /** Indikator kisi-kisi 1–40; tepat sekali per paket. */
  indicator_id: number;
  /** Label topik indikator (identik lintas paket untuk indikator yang sama). */
  topic: string;
  type: QuestionType;
  question: string;
  options: QuestionOption[];
  /** Kunci jawaban — hanya ditampilkan setelah attempt dikumpulkan. */
  answer: QuestionAnswer;
  explanation: string;
  /** Penjelasan per opsi untuk review terstruktur; opsional pada bank lama. */
  option_explanations?: Partial<Record<OptionId, string>>;
  difficulty: Difficulty;
  cognitive_level: string;
  /** ID sumber di register `sources` (lihat SOURCES.md). */
  source_ids: string[];
  /** Media pendukung dari sumber soal, misalnya diagram Fisika. */
  imageSrc?: string;
  imageAlt?: string;
  /** Tabel data yang menjadi bagian dari stimulus soal. */
  questionTable?: MateriTable;
}

export interface SourceInfo {
  title: string;
  authors: string;
  year: number | string;
  publisher: string;
  isbn?: string;
  url: string;
  sections: string;
}

export interface QuestionBank {
  title: string;
  version: string;
  language: string;
  question_count: number;
  package_count: Record<PackageId, number>;
  format: string;
  notes: string[];
  sources: Record<string, SourceInfo>;
  questions: Question[];
}

/* ---------------------------------- Attempt ---------------------------------- */

export type AttemptStatus = 'in_progress' | 'submitted';

/** Map jawaban: questionId → optionId yang dipilih (absen = belum dijawab). */
export type AnswerMap = Record<string, QuestionAnswer | undefined>;

export interface QuestionOutcome {
  questionId: string;
  indicatorId: number;
  selected: QuestionAnswer | null;
  correct: QuestionAnswer;
  status: 'correct' | 'incorrect' | 'unanswered';
}

export interface AttemptResult {
  total: number;
  correct: number;
  /** Jawaban terisi tetapi salah — dipisah dari soal kosong. */
  incorrect: number;
  /** Tanpa jawaban; tetap dihitung tidak benar untuk persentase. */
  unanswered: number;
  /** jumlah benar / total × 100 (satu angka desimal bila perlu). */
  percentage: number;
  outcomes: QuestionOutcome[];
}

export interface Attempt {
  id: string;
  subjectId?: string;
  package: PackageId;
  status: AttemptStatus;
  createdAt: string;
  updatedAt: string;
  submittedAt: string | null;
  /** Indeks soal terakhir yang dibuka (0-based, urutan data JSON). */
  currentIndex: number;
  answers: AnswerMap;
  /** ID soal yang ditandai untuk ditinjau. */
  marked: string[];
  result: AttemptResult | null;
}

export interface AttemptMeta {
  id: string;
  package: PackageId;
  status: AttemptStatus;
  updatedAt: string;
  submittedAt: string | null;
  percentage: number | null;
}

/* ---------------------------------- Progres ---------------------------------- */

export interface ProgressSummary {
  /** Attempt yang sudah dikumpulkan, terbaru dulu. */
  submitted: AttemptMeta[];
  /** Attempt yang masih berjalan (bisa dilanjutkan). */
  inProgress: AttemptMeta[];
  totalSubmitted: number;
  /** Progres tersimpan di browser ini; false = fallback memori (tidak awet). */
  persistent: boolean;
}

/* ----------------------------------- Materi ---------------------------------- */

export interface MateriPoint {
  label?: string;
  text: string;
}

export interface MateriTable {
  headers: string[];
  rows: string[][];
}

export interface MateriSection {
  heading?: string;
  level?: 2 | 3;
  paragraphs?: string[];
  points?: MateriPoint[];
  ordered?: string[];
  tables?: MateriTable[];
  callouts?: string[];
  note?: { label: string; text: string };
}

export interface MateriTopic {
  slug: string;
  title: string;
  /** Ringkasan satu–dua kalimat untuk kartu daftar. */
  summary: string;
  /** true = memakai sumber eksternal (di luar buku PAI XI–XII yang diunggah). */
  externalSource: boolean;
  /** Rentang indikator kisi-kisi yang dicakup kelompok ini. */
  indicatorRange: [number, number];
  sections: MateriSection[];
  /** Catatan verifikasi atau batas pembahasan dari MATERI_RINGKAS.md. */
  note?: { label: string; text: string };
  /** Baris rujukan teks bebas dari MATERI_RINGKAS.md. */
  references: string[];
  /** ID sumber register untuk ditampilkan sebagai kartu sumber. */
  sourceIds: string[];
}
