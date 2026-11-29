import { describe, expect, it } from 'vitest';
import { getHubQuestions, hubValidation, HUB_SUBJECTS } from './studyHub';

describe('PSAS Study Hub v6 materials and v5 question data', () => {
  it('passes structural validation for every subject and package', () => {
    expect(hubValidation).toEqual({ ok: true });
    expect(HUB_SUBJECTS).toHaveLength(4);
  });

  it('exposes one independent material card source for every v6 topic', () => {
    expect(HUB_SUBJECTS.reduce((total, subject) => total + subject.topics.length, 0)).toBe(14);
    expect(
      HUB_SUBJECTS.find((subject) => subject.subjectId === 'matematika-wajib')?.topics,
    ).toHaveLength(3);
  });

  it('keeps the v5 package counts and order', () => {
    expect(getHubQuestions('pai-xii', 'A')).toHaveLength(40);
    expect(getHubQuestions('pendidikan-pancasila', 'B')).toHaveLength(40);
    expect(getHubQuestions('bahasa-jawa', 'C')).toHaveLength(40);
    expect(getHubQuestions('matematika-wajib', 'A')).toHaveLength(35);
    expect(getHubQuestions('matematika-wajib', 'A')[0]?.indicator_id).toBe(1);
  });

  it('normalizes PGK as a multiple-answer question', () => {
    const mathQuestions = getHubQuestions('matematika-wajib', 'A');
    const pgk = mathQuestions.find((question) => question.type === 'multiple_choice');
    expect(pgk).toBeDefined();
    expect(Array.isArray(pgk?.answer)).toBe(true);
    expect(pgk?.options).toHaveLength(5);
  });
});

