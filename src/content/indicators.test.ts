import { describe, expect, it } from 'vitest';
import { getExamIndicators } from './indicators';
import { HUB_SUBJECTS } from './studyHub';

describe('exam indicator registry', () => {
  it('keeps the indicator count from each supplied subject blueprint', () => {
    expect(
      HUB_SUBJECTS.map((subject) => [subject.subjectId, getExamIndicators(subject).length]),
    ).toEqual([
      ['pai-xii', 40],
      ['pendidikan-pancasila', 40],
      ['bahasa-jawa', 40],
      ['matematika-wajib', 35],
      ['bahasa-indonesia', 40],
      ['sejarah-indonesia', 40],
      ['pjok', 40],
      ['matematika-tingkat-lanjut', 35],
      ['fisika', 35],
      ['kimia', 35],
      ['seni-budaya', 40],
      ['biologi', 40],
      ['pkwu', 40],
    ]);
  });

  it('keeps indicator numbers unique and ordered per subject', () => {
    for (const subject of HUB_SUBJECTS) {
      const indicators = getExamIndicators(subject);
      expect(indicators.map((item) => item.number)).toEqual(
        Array.from({ length: indicators.length }, (_, index) => index + 1),
      );
    }
  });
});

