import { describe, expect, it } from 'vitest';
import { createProgressStore } from './storage';
import { createAttempt } from './attempt';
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

function memoryStorage(): Storage {
  const values = new Map<string, string>();
  return {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => {
      values.set(key, value);
    },
    removeItem: (key) => {
      values.delete(key);
    },
    clear: () => values.clear(),
    key: (index) => [...values.keys()][index] ?? null,
    get length() {
      return values.size;
    },
  };
}

describe('progress storage', () => {
  it('persists and restores attempts by session namespace', () => {
    const storage = memoryStorage();
    const attempt = createAttempt('A', [question]);
    const first = createProgressStore('session-a', storage);
    first.saveAttempt(attempt);
    const second = createProgressStore('session-a', storage);
    expect(second.getAttempt(attempt.id)).toEqual(attempt);
    expect(second.summary().inProgress[0]?.id).toBe(attempt.id);
  });

  it('falls back to memory when storage is unavailable', () => {
    const store = createProgressStore('session-fallback', null);
    const attempt = createAttempt('A', [question]);
    store.saveAttempt(attempt);
    expect(store.persistent).toBe(false);
    expect(store.getAttempt(attempt.id)).toEqual(attempt);
  });
});

