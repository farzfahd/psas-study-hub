import type { AnswerMap, AttemptResult, Question, QuestionAnswer, QuestionOutcome } from './types';

function answersEqual(left: QuestionAnswer, right: QuestionAnswer): boolean {
  if (Array.isArray(left) || Array.isArray(right)) {
    if (!Array.isArray(left) || !Array.isArray(right) || left.length !== right.length) return false;
    return [...left].sort().every((value, index) => value === [...right].sort()[index]);
  }
  return left === right;
}

/**
 * Penilaian — bobot setiap soal sama.
 * - Persentase = jumlah benar / total × 100.
 * - Jawaban kosong dihitung TIDAK BENAR, tetapi dihitung terpisah dari
 *   jawaban salah (unanswered vs incorrect).
 * - Tidak ada pengungkapan kunci sebelum submit; fungsi ini hanya dipanggil
 *   saat attempt dikumpulkan (atau di layar hasil).
 */
export function scoreAttempt(questions: Question[], answers: AnswerMap): AttemptResult {
  const outcomes: QuestionOutcome[] = [];
  let correct = 0;
  let incorrect = 0;
  let unanswered = 0;

  for (const q of questions) {
    const selected = answers[q.id] ?? null;
    let status: QuestionOutcome['status'];
    if (selected === null) {
      status = 'unanswered';
      unanswered += 1;
    } else if (answersEqual(selected, q.answer)) {
      status = 'correct';
      correct += 1;
    } else {
      status = 'incorrect';
      incorrect += 1;
    }
    outcomes.push({
      questionId: q.id,
      indicatorId: q.indicator_id,
      selected,
      correct: q.answer,
      status,
    });
  }

  const total = questions.length;
  const percentage = total === 0 ? 0 : Math.round((correct / total) * 1000) / 10;

  return { total, correct, incorrect, unanswered, percentage, outcomes };
}

