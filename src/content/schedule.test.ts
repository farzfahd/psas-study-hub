import { describe, expect, it } from 'vitest';
import { getScheduleContext } from './schedule';

describe('class XII exam schedule context', () => {
  it('shows the active morning subject before the day ends', () => {
    const context = getScheduleContext(new Date(2026, 10, 30, 8, 0));
    expect(context.entries.map((entry) => entry.subjectLabel)).toEqual(['Pendidikan Agama']);
  });

  it('moves to the next exam day after all sessions finish', () => {
    const context = getScheduleContext(new Date(2026, 10, 30, 11, 0));
    expect(context.entries.map((entry) => entry.subjectLabel)).toEqual([
      'Bahasa Indonesia',
      'Matematika Wajib',
    ]);
  });
});
