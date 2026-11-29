import { describe, expect, it } from 'vitest';
import { scoreAttempt } from './scoring';
import type { Question } from './types';

const questions: Question[] = [
  {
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
    answer: 'B',
    explanation: 'Karena B.',
    difficulty: 'Mudah',
    cognitive_level: 'C1',
    source_ids: ['S'],
  },
  {
    id: 'q2',
    package: 'A',
    indicator_id: 2,
    topic: 'T',
    type: 'single_choice',
    question: 'Dua?',
    options: [
      { id: 'A', text: 'A' },
      { id: 'B', text: 'B' },
      { id: 'C', text: 'C' },
      { id: 'D', text: 'D' },
      { id: 'E', text: 'E' },
    ],
    answer: 'C',
    explanation: 'Karena C.',
    difficulty: 'Sedang',
    cognitive_level: 'C2',
    source_ids: ['S'],
  },
  {
    id: 'q3',
    package: 'A',
    indicator_id: 3,
    topic: 'T',
    type: 'single_choice',
    question: 'Tiga?',
    options: [
      { id: 'A', text: 'A' },
      { id: 'B', text: 'B' },
      { id: 'C', text: 'C' },
      { id: 'D', text: 'D' },
      { id: 'E', text: 'E' },
    ],
    answer: 'D',
    explanation: 'Karena D.',
    difficulty: 'Sulit',
    cognitive_level: 'C3',
    source_ids: ['S'],
  },
];

describe('scoreAttempt', () => {
  it('separates correct, incorrect, and unanswered answers', () => {
    const result = scoreAttempt(questions, { q1: 'B', q2: 'A' });
    expect(result).toMatchObject({
      total: 3,
      correct: 1,
      incorrect: 1,
      unanswered: 1,
      percentage: 33.3,
    });
    expect(result.outcomes.map((outcome) => outcome.status)).toEqual([
      'correct',
      'incorrect',
      'unanswered',
    ]);
  });
});

