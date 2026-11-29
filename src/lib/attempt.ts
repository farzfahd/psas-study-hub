import { scoreAttempt } from './scoring';
import type { AnswerMap, Attempt, PackageId, Question, QuestionAnswer } from './types';

/**
 * State attempt yang murni (tanpa side-effect) supaya mudah diuji.
 * Semua fungsi mengembalikan attempt BARU (immutability), kecuali
 * submitAttempt yang idempoten untuk mencegah pengumpulan ganda.
 */

function nowIso(now: Date): string {
  return now.toISOString();
}

export function createAttempt(
  pkg: PackageId,
  questions: Question[],
  now: Date = new Date(),
  subjectId?: string,
): Attempt {
  const answers: AnswerMap = {};
  for (const q of questions) {
    answers[q.id] = undefined; // belum dijawab
  }
  const iso = nowIso(now);
  return {
    id: `attempt-${now.getTime()}-${Math.random().toString(36).slice(2, 10)}`,
    subjectId,
    package: pkg,
    status: 'in_progress',
    createdAt: iso,
    updatedAt: iso,
    submittedAt: null,
    currentIndex: 0,
    answers,
    marked: [],
    result: null,
  };
}

function touch(attempt: Attempt, patch: Partial<Attempt>, now: Date): Attempt {
  return { ...attempt, ...patch, updatedAt: nowIso(now) };
}

/** Pilih opsi untuk satu soal. Submit attempt tidak bisa diubah lagi. */
export function setAnswer(
  attempt: Attempt,
  questionId: string,
  optionId: QuestionAnswer | null,
  now: Date = new Date(),
): Attempt {
  if (attempt.status === 'submitted') return attempt;
  const answers: AnswerMap = { ...attempt.answers };
  answers[questionId] = optionId ?? undefined;
  return touch(attempt, { answers }, now);
}

/** Hapus jawaban (kembali kosong). */
export function clearAnswer(attempt: Attempt, questionId: string, now: Date = new Date()): Attempt {
  return setAnswer(attempt, questionId, null, now);
}

export function toggleMark(attempt: Attempt, questionId: string, now: Date = new Date()): Attempt {
  if (attempt.status === 'submitted') return attempt;
  const marked = attempt.marked.includes(questionId)
    ? attempt.marked.filter((id) => id !== questionId)
    : [...attempt.marked, questionId];
  return touch(attempt, { marked }, now);
}

export function goToQuestion(
  attempt: Attempt,
  index: number,
  questionCount: number,
  now: Date = new Date(),
): Attempt {
  const clamped = Math.min(Math.max(0, index), Math.max(0, questionCount - 1));
  if (attempt.currentIndex === clamped) return attempt;
  return touch(attempt, { currentIndex: clamped }, now);
}

export function isAnswered(attempt: Attempt, questionId: string): boolean {
  return attempt.answers[questionId] !== undefined && attempt.answers[questionId] !== null;
}

export function isMarked(attempt: Attempt, questionId: string): boolean {
  return attempt.marked.includes(questionId);
}

export function countAnswered(attempt: Attempt, questions: Question[]): number {
  let n = 0;
  for (const q of questions) {
    if (isAnswered(attempt, q.id)) n += 1;
  }
  return n;
}

export function countUnanswered(attempt: Attempt, questions: Question[]): number {
  return questions.length - countAnswered(attempt, questions);
}

/**
 * Kumpulkan attempt: mengunci jawaban dan menghitung hasil sekali.
 *
 * Idempoten — pemanggilan berulang (double klik / race) mengembalikan
 * attempt yang sama apa adanya, sehingga hasilnya konsisten.
 */
export function submitAttempt(
  attempt: Attempt,
  questions: Question[],
  now: Date = new Date(),
): Attempt {
  if (attempt.status === 'submitted') return attempt;
  const result = scoreAttempt(questions, attempt.answers);
  return {
    ...attempt,
    status: 'submitted',
    submittedAt: nowIso(now),
    updatedAt: nowIso(now),
    result,
  };
}

/** Cek defensif sebelum submit di UI. */
export function canSubmit(attempt: Attempt): boolean {
  return attempt.status === 'in_progress';
}

