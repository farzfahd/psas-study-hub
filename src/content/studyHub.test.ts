import { describe, expect, it } from 'vitest';
import { getHubQuestions, hubValidation, HUB_SUBJECTS } from './studyHub';

describe('PSAS Study Hub v6 materials and v5 question data', () => {
  it('passes structural validation for every subject and package', () => {
    expect(hubValidation).toEqual({ ok: true });
    expect(HUB_SUBJECTS).toHaveLength(13);
  });

  it('exposes one independent material card source for every v6 topic', () => {
    expect(HUB_SUBJECTS.reduce((total, subject) => total + subject.topics.length, 0)).toBe(61);
    expect(
      HUB_SUBJECTS.find((subject) => subject.subjectId === 'matematika-wajib')?.topics,
    ).toHaveLength(3);
    expect(
      HUB_SUBJECTS.find((subject) => subject.subjectId === 'sejarah-indonesia')?.topics,
    ).toHaveLength(2);
    expect(HUB_SUBJECTS.find((subject) => subject.subjectId === 'kimia')?.topics).toHaveLength(9);
    expect(
      HUB_SUBJECTS.find((subject) => subject.subjectId === 'seni-budaya')?.topics,
    ).toHaveLength(4);
    expect(HUB_SUBJECTS.find((subject) => subject.subjectId === 'biologi')?.topics).toHaveLength(8);
    expect(HUB_SUBJECTS.find((subject) => subject.subjectId === 'pkwu')?.topics).toHaveLength(10);
  });

  it('keeps the v5 package counts and order', () => {
    expect(getHubQuestions('pai-xii', 'A')).toHaveLength(40);
    expect(getHubQuestions('pendidikan-pancasila', 'B')).toHaveLength(40);
    expect(getHubQuestions('bahasa-jawa', 'C')).toHaveLength(40);
    expect(getHubQuestions('matematika-wajib', 'A')).toHaveLength(35);
    expect(getHubQuestions('bahasa-indonesia', 'A')).toHaveLength(40);
    expect(getHubQuestions('bahasa-indonesia', 'HOTS')).toHaveLength(40);
    expect(getHubQuestions('sejarah-indonesia', 'A')).toHaveLength(40);
    expect(getHubQuestions('sejarah-indonesia', 'HOTS')).toHaveLength(40);
    expect(getHubQuestions('pjok', 'A')).toHaveLength(40);
    expect(getHubQuestions('pjok', 'HOTS')).toHaveLength(40);
    expect(getHubQuestions('matematika-tingkat-lanjut', 'A')).toHaveLength(35);
    expect(getHubQuestions('matematika-tingkat-lanjut', 'HOTS')).toHaveLength(35);
    expect(getHubQuestions('fisika', 'A')).toHaveLength(35);
    expect(getHubQuestions('fisika', 'HOTS')).toHaveLength(35);
    expect(getHubQuestions('kimia', 'A')).toHaveLength(35);
    expect(getHubQuestions('kimia', 'HOTS')).toHaveLength(35);
    expect(getHubQuestions('seni-budaya', 'A')).toHaveLength(40);
    expect(getHubQuestions('seni-budaya', 'HOTS')).toHaveLength(40);
    expect(getHubQuestions('biologi', 'A')).toHaveLength(40);
    expect(getHubQuestions('biologi', 'HOTS')).toHaveLength(40);
    expect(getHubQuestions('pkwu', 'A')).toHaveLength(40);
    expect(getHubQuestions('pkwu', 'HOTS')).toHaveLength(40);
    expect(getHubQuestions('pkwu', 'A')[0]?.options).toHaveLength(5);
    expect(getHubQuestions('fisika', 'A')[7]?.questionTable?.headers).toHaveLength(4);
    expect(HUB_SUBJECTS.find((subject) => subject.subjectId === 'fisika')?.stimuli).toHaveLength(
      10,
    );
    const physicsStimuli = HUB_SUBJECTS.find((subject) => subject.subjectId === 'fisika')?.stimuli;
    expect(
      physicsStimuli?.every((stimulus) =>
        stimulus.paragraphs.every((paragraph) => !/Kunci:|Pembahasan:/i.test(paragraph)),
      ),
    ).toBe(true);
    expect(getHubQuestions('matematika-wajib', 'A')[0]?.indicator_id).toBe(1);
  });

  it('keeps Bahasa Indonesia stimulus separate from its question bank', () => {
    const bindo = HUB_SUBJECTS.find((subject) => subject.subjectId === 'bahasa-indonesia');
    expect(bindo?.stimuli).toHaveLength(40);
    expect(bindo?.stimuli?.filter((stimulus) => stimulus.kind === 'infographic')).toHaveLength(5);
    expect(bindo?.stimuli?.filter((stimulus) => stimulus.kind === 'text')).toHaveLength(35);
  });

  it('normalizes PGK as a multiple-answer question', () => {
    const mathQuestions = getHubQuestions('matematika-wajib', 'A');
    const pgk = mathQuestions.find((question) => question.type === 'multiple_choice');
    expect(pgk).toBeDefined();
    expect(Array.isArray(pgk?.answer)).toBe(true);
    expect(pgk?.options).toHaveLength(5);
  });
});

