import { describe, expect, it } from 'vitest';
import { MATERI_TOPICS } from './materi';
import { PAI_EXAM_INDICATORS } from './indicators';

describe('latest PAI learning content', () => {
  it('keeps five topics and all 40 indicators in the material source', () => {
    expect(MATERI_TOPICS).toHaveLength(5);
    expect(
      MATERI_TOPICS.reduce(
        (total, topic) => total + (topic.indicatorRange[1] - topic.indicatorRange[0] + 1),
        0,
      ),
    ).toBe(40);
    expect(PAI_EXAM_INDICATORS).toHaveLength(40);
  });

  it('preserves ordered lists and tables from the markdown source', () => {
    const allSections = MATERI_TOPICS.flatMap((topic) => topic.sections);
    expect(allSections.some((section) => (section.ordered?.length ?? 0) >= 5)).toBe(true);
    expect(allSections.some((section) => (section.tables?.length ?? 0) > 0)).toBe(true);
  });
});

