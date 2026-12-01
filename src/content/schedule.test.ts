import { describe, expect, it } from 'vitest';
import { CLASS_XII_SCHEDULE, getScheduleContext } from './schedule';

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

  it('uses the requested labels and excludes removed subjects', () => {
    const labels = CLASS_XII_SCHEDULE.map((entry) => entry.subjectLabel).join(' | ');
    expect(labels).toContain('Penjaskes');
    expect(labels).toContain('Sejarah Umum');
    expect(labels).not.toMatch(/Ekonomi|Geografi|Sosiologi|Informatika|Sej MPL/);
  });
});
