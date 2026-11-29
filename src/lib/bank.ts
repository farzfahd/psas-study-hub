import type { OptionId, PackageId, Question, QuestionBank } from './types';
import { OPTION_IDS, PACKAGE_IDS } from './types';
// V2 adalah bank terbaru di folder NEW. question_bank.json lama dipertahankan
// sebagai arsip sumber sebelumnya, tetapi tidak lagi menjadi sumber runtime.
import rawBank from '../../NEW/subject_modules/pai-xii/question_bank_pai_xii.json';

/**
 * Validasi bank soal saat aplikasi start.
 *
 * Kebijakan: JANGAN membuat data soal pengganti ketika validasi gagal.
 * Jika ada satu saja kesalahan, aplikasi menampilkan daftar error yang jelas.
 */

export type BankValidation = { ok: true; bank: QuestionBank } | { ok: false; errors: string[] };

const EXPECTED_TOTAL = 120;
const EXPECTED_PER_PACKAGE = 40;
const EXPECTED_INDICATORS = 40;

function isOptionId(value: unknown): value is OptionId {
  return typeof value === 'string' && (OPTION_IDS as readonly string[]).includes(value);
}

function isPackageId(value: unknown): value is PackageId {
  return typeof value === 'string' && (PACKAGE_IDS as readonly string[]).includes(value);
}

function validateQuestion(item: unknown, index: number, errors: string[]): void {
  const where = `soal #${index + 1}`;
  if (typeof item !== 'object' || item === null) {
    errors.push(`${where}: bukan objek yang valid.`);
    return;
  }
  const q = item as Record<string, unknown>;

  if (typeof q.id !== 'string' || q.id.trim() === '') {
    errors.push(`${where}: "id" kosong atau bukan string.`);
  }
  if (!isPackageId(q.package)) {
    errors.push(`${where}: "package" harus A, B, atau C (diterima: ${String(q.package)}).`);
  }
  if (typeof q.indicator_id !== 'number' || !Number.isInteger(q.indicator_id)) {
    errors.push(`${where}: "indicator_id" harus bilangan bulat.`);
  }
  if (typeof q.topic !== 'string' || q.topic.trim() === '') {
    errors.push(`${where}: "topic" kosong.`);
  }
  if (q.type !== 'single_choice') {
    errors.push(`${where}: "type" harus "single_choice".`);
  }
  if (typeof q.question !== 'string' || q.question.trim() === '') {
    errors.push(`${where}: teks soal kosong.`);
  }

  if (!Array.isArray(q.options)) {
    errors.push(`${where}: "options" bukan array.`);
  } else {
    const ids = q.options.map((o: { id?: unknown }) => o?.id);
    if (ids.length !== 5) {
      errors.push(`${where}: harus tepat 5 opsi (ditemukan ${ids.length}).`);
    }
    const unique = new Set(ids);
    if (unique.size !== ids.length) {
      errors.push(`${where}: ID opsi tidak unik (${ids.join(', ')}).`);
    }
    for (const expected of OPTION_IDS) {
      if (!ids.includes(expected)) {
        errors.push(`${where}: opsi ${expected} tidak ada.`);
      }
    }
    for (const opt of q.options as Array<Record<string, unknown>>) {
      if (typeof opt?.text !== 'string' || opt.text.trim() === '') {
        errors.push(`${where}: teks opsi ${String(opt?.id)} kosong.`);
      }
    }
  }

  if (!isOptionId(q.answer)) {
    errors.push(`${where}: "answer" (${String(q.answer)}) bukan salah satu ID opsi A–E.`);
  } else if (
    Array.isArray(q.options) &&
    !q.options.some((o: { id?: unknown }) => o.id === q.answer)
  ) {
    errors.push(`${where}: "answer" tidak cocok dengan ID opsi yang tersedia.`);
  }

  if (typeof q.explanation !== 'string' || q.explanation.trim() === '') {
    errors.push(`${where}: "explanation" kosong.`);
  }
  if (typeof q.difficulty !== 'string' || q.difficulty.trim() === '') {
    errors.push(`${where}: "difficulty" kosong.`);
  }
  if (typeof q.cognitive_level !== 'string' || q.cognitive_level.trim() === '') {
    errors.push(`${where}: "cognitive_level" kosong.`);
  }
  if (!Array.isArray(q.source_ids) || q.source_ids.length === 0) {
    errors.push(`${where}: "source_ids" kosong.`);
  }
}

/**
 * Validasi menyeluruh: jumlah, distribusi per paket, kelengkapan indikator,
 * opsi unik, kunci jawaban, dan pembahasan.
 */
export function validateBank(raw: unknown): BankValidation {
  const errors: string[] = [];

  if (typeof raw !== 'object' || raw === null) {
    return { ok: false, errors: ['question_bank.json bukan objek JSON yang valid.'] };
  }
  const bank = raw as Record<string, unknown>;
  const questions = bank.questions;

  if (!Array.isArray(questions)) {
    return { ok: false, errors: ['question_bank.json tidak memuat array "questions".'] };
  }

  if (questions.length !== EXPECTED_TOTAL) {
    errors.push(`Jumlah soal harus ${EXPECTED_TOTAL}, ditemukan ${questions.length}.`);
  }

  // ID unik
  const ids = questions.map((q) => (q as { id?: unknown }).id);
  if (new Set(ids).size !== ids.length) {
    const seen = new Set<string>();
    const dupes = ids.filter((id) => {
      const s = String(id);
      if (seen.has(s)) return true;
      seen.add(s);
      return false;
    });
    errors.push(`ID soal duplikat: ${[...new Set(dupes)].join(', ')}.`);
  }

  // Validasi per item
  questions.forEach((item, i) => validateQuestion(item, i, errors));

  // Distribusi per paket + indikator 1–40 tepat sekali
  for (const pkg of PACKAGE_IDS) {
    const items = questions.filter(
      (q) => (q as { package?: unknown }).package === pkg,
    ) as Question[];
    if (items.length !== EXPECTED_PER_PACKAGE) {
      errors.push(
        `Paket ${pkg} harus berisi ${EXPECTED_PER_PACKAGE} soal, ditemukan ${items.length}.`,
      );
      continue;
    }
    const counts = new Map<number, number>();
    for (const item of items) {
      if (typeof item.indicator_id === 'number') {
        counts.set(item.indicator_id, (counts.get(item.indicator_id) ?? 0) + 1);
      }
    }
    const missing: number[] = [];
    const duplicated: number[] = [];
    for (let ind = 1; ind <= EXPECTED_INDICATORS; ind += 1) {
      const c = counts.get(ind) ?? 0;
      if (c === 0) missing.push(ind);
      if (c > 1) duplicated.push(ind);
    }
    if (missing.length > 0) {
      errors.push(`Paket ${pkg}: indikator tidak ada — ${missing.join(', ')}.`);
    }
    if (duplicated.length > 0) {
      errors.push(`Paket ${pkg}: indikator ganda — ${duplicated.join(', ')}.`);
    }
    const outOfRange = [...counts.keys()].filter((n) => n < 1 || n > EXPECTED_INDICATORS);
    if (outOfRange.length > 0) {
      errors.push(`Paket ${pkg}: indikator di luar rentang 1–40 — ${outOfRange.join(', ')}.`);
    }
  }

  // Sumber harus dikenal register
  const sources = bank.sources;
  if (typeof sources !== 'object' || sources === null) {
    errors.push('question_bank.json tidak memuat register "sources".');
  } else {
    const known = new Set(Object.keys(sources as Record<string, unknown>));
    const unknownIds = new Set<string>();
    for (const q of questions as Array<{ source_ids?: unknown }>) {
      if (Array.isArray(q.source_ids)) {
        for (const s of q.source_ids) {
          if (typeof s !== 'string' || !known.has(s)) unknownIds.add(String(s));
        }
      }
    }
    if (unknownIds.size > 0) {
      errors.push(`source_ids tidak dikenal: ${[...unknownIds].join(', ')}.`);
    }
  }

  if (typeof bank.title !== 'string' || bank.title.trim() === '') {
    errors.push('"title" bank soal kosong.');
  }

  if (errors.length > 0) {
    return { ok: false, errors };
  }
  return { ok: true, bank: raw as QuestionBank };
}

/** Hasil validasi bank bawaan proyek (dijalankan saat start). */
export const bankValidation: BankValidation = validateBank(rawBank);

/** Soal satu paket, urutan mengikuti data JSON (tanpa randomisasi diam-diam). */
export function getPackageQuestions(bank: QuestionBank, pkg: PackageId): Question[] {
  return bank.questions.filter((q) => q.package === pkg);
}

export function getQuestionById(bank: QuestionBank, id: string): Question | undefined {
  return bank.questions.find((q) => q.id === id);
}

