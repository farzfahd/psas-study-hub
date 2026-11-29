import { describe, expect, it } from 'vitest';
import { createAttempt, goToQuestion, submitAttempt, toggleMark, setAnswer } from './attempt';
import type { Question } from './types';

const question: Question = {
  id: 'q1',
  package: 'A',
  indicator_id: 1,
  topic: 'T',
  type: 'single_choice',
  question: 'Satu?',
  options: [
    { id: 'A', text: 'A' },
    { id: 'B', text: 'B' },
    { id: 'C', text: 'C' },
    { id: 'D', text: 'D' },
    { id: 'E', text: 'E' },
  ],
  answer: 'A',
  explanation: 'Karena A.',
  difficulty: 'Mudah',
  cognitive_level: 'C1',
  source_ids: ['S'],
};
const questions = [question];

describe('attempt lifecycle', () => {
  it('tracks answers, review marks, and clamps navigation', () => {
    const attempt = createAttempt('A', questions, new Date('2026-01-01T00:00:00Z'));
    const answered = setAnswer(attempt, 'q1', 'A');
    const marked = toggleMark(answered, 'q1');
    expect(marked.answers.q1).toBe('A');
    expect(marked.marked).toEqual(['q1']);
    expect(goToQuestion(marked, 99, 1).currentIndex).toBe(0);
  });

  it('submits once and remains immutable after submission', () => {
    const attempt = createAttempt('A', questions);
    const submitted = submitAttempt(setAnswer(attempt, 'q1', 'A'), questions);
    expect(submitted.status).toBe('submitted');
    expect(submitted.result?.correct).toBe(1);
    expect(submitAttempt(submitted, questions)).toBe(submitted);
    expect(setAnswer(submitted, 'q1', 'B')).toBe(submitted);
  });
});

