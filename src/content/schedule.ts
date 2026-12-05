import type { HubSubject } from './studyHub';

export interface ExamScheduleEntry {
  id: string;
  date: string;
  dayLabel: string;
  session: 'I' | 'II';
  start: string;
  end: string;
  subjectLabel: string;
  subjectId?: HubSubject['subjectId'];
}

/** Jadwal PSAS kelas XII yang ditranskripsikan dari gambar jadwal pengguna. */
export const CLASS_XII_SCHEDULE: readonly ExamScheduleEntry[] = [
  {
    id: '2026-11-30-pai',
    date: '2026-11-30',
    dayLabel: 'Senin, 30 November 2026',
    session: 'I',
    start: '07.30',
    end: '09.00',
    subjectLabel: 'Pendidikan Agama',
    subjectId: 'pai-xii',
  },
  {
    id: '2026-11-30-pp',
    date: '2026-11-30',
    dayLabel: 'Senin, 30 November 2026',
    session: 'I',
    start: '09.00',
    end: '10.30',
    subjectLabel: 'Pendidikan Pancasila',
    subjectId: 'pendidikan-pancasila',
  },
  {
    id: '2026-12-01-indonesia',
    date: '2026-12-01',
    dayLabel: 'Selasa, 1 Desember 2026',
    session: 'I',
    start: '07.30',
    end: '09.00',
    subjectLabel: 'Bahasa Indonesia',
    subjectId: 'bahasa-indonesia',
  },
  {
    id: '2026-12-01-math',
    date: '2026-12-01',
    dayLabel: 'Selasa, 1 Desember 2026',
    session: 'I',
    start: '09.00',
    end: '10.30',
    subjectLabel: 'Matematika Wajib',
    subjectId: 'matematika-wajib',
  },
  {
    id: '2026-12-02-inggris',
    date: '2026-12-02',
    dayLabel: 'Rabu, 2 Desember 2026',
    session: 'I',
    start: '07.30',
    end: '09.00',
    subjectLabel: 'Bahasa Inggris',
  },
  {
    id: '2026-12-02-penjaskes',
    date: '2026-12-02',
    dayLabel: 'Rabu, 2 Desember 2026',
    session: 'I',
    start: '09.00',
    end: '10.30',
    subjectLabel: 'Penjaskes',
    subjectId: 'pjok',
  },
  {
    id: '2026-12-03-sejarah',
    date: '2026-12-03',
    dayLabel: 'Kamis, 3 Desember 2026',
    session: 'I',
    start: '07.30',
    end: '09.00',
    subjectLabel: 'Sejarah Umum',
    subjectId: 'sejarah-indonesia',
  },
  {
    id: '2026-12-03-fisika',
    date: '2026-12-03',
    dayLabel: 'Kamis, 3 Desember 2026',
    session: 'I',
    start: '09.00',
    end: '10.30',
    subjectLabel: 'Fisika MPL',
    subjectId: 'fisika',
  },
  {
    id: '2026-12-04-seni',
    date: '2026-12-04',
    dayLabel: 'Jumat, 4 Desember 2026',
    session: 'I',
    start: '07.30',
    end: '09.00',
    subjectLabel: 'Seni Budaya',
    subjectId: 'seni-budaya',
  },
  {
    id: '2026-12-04-kimia',
    date: '2026-12-04',
    dayLabel: 'Jumat, 4 Desember 2026',
    session: 'I',
    start: '09.00',
    end: '10.30',
    subjectLabel: 'Kimia MPL',
    subjectId: 'kimia',
  },
  {
    id: '2026-12-07-pkwu',
    date: '2026-12-07',
    dayLabel: 'Senin, 7 Desember 2026',
    session: 'I',
    start: '07.30',
    end: '09.00',
    subjectLabel: 'PKWU',
    subjectId: 'pkwu',
  },
  {
    id: '2026-12-07-biologi',
    date: '2026-12-07',
    dayLabel: 'Senin, 7 Desember 2026',
    session: 'I',
    start: '09.00',
    end: '10.30',
    subjectLabel: 'Biologi MPL',
    subjectId: 'biologi',
  },
  {
    id: '2026-12-08-mat-tl',
    date: '2026-12-08',
    dayLabel: 'Selasa, 8 Desember 2026',
    session: 'I',
    start: '07.30',
    end: '09.00',
    subjectLabel: 'Matematika TL',
    subjectId: 'matematika-tingkat-lanjut',
  },
  {
    id: '2026-12-08-jawa',
    date: '2026-12-08',
    dayLabel: 'Selasa, 8 Desember 2026',
    session: 'I',
    start: '09.00',
    end: '10.30',
    subjectLabel: 'Bahasa Jawa',
    subjectId: 'bahasa-jawa',
  },
];

function toMinutes(value: string): number {
  const [hour = 0, minute = 0] = value.split('.').map(Number);
  return hour * 60 + minute;
}

function localDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export interface ScheduleContext {
  title: string;
  description: string;
  entries: readonly ExamScheduleEntry[];
}

/** Menentukan sesi yang ditampilkan di beranda berdasarkan tanggal dan jam lokal perangkat. */
export function getScheduleContext(now = new Date()): ScheduleContext {
  const today = localDateKey(now);
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  const todayEntries = CLASS_XII_SCHEDULE.filter((entry) => entry.date === today);
  const activeOrUpcoming = todayEntries.filter((entry) => toMinutes(entry.end) > currentMinutes);

  if (activeOrUpcoming.length > 0) {
    const entry = activeOrUpcoming[0];
    if (!entry) return getScheduleContext(new Date(now.getTime() + 60_000));
    const active = toMinutes(entry.start) <= currentMinutes;
    return {
      title: active ? 'Sesi ujian saat ini' : 'Sesi ujian berikutnya',
      description: active
        ? `${entry.subjectLabel} sedang berlangsung sesuai jadwal kelas XII.`
        : `${entry.subjectLabel} adalah sesi berikutnya hari ini.`,
      entries: [entry],
    };
  }

  const nextDate = CLASS_XII_SCHEDULE.find((entry) => entry.date > today)?.date;
  const nextEntries = nextDate ? CLASS_XII_SCHEDULE.filter((entry) => entry.date === nextDate) : [];
  const nextEntry = nextEntries[0];
  return {
    title: nextEntry ? 'Persiapan jadwal berikutnya' : 'Jadwal PSAS selesai',
    description: nextEntry
      ? `${nextEntry.dayLabel} menjadi jadwal berikutnya untuk kelas XII.`
      : 'Seluruh jadwal PSAS kelas XII pada kalender ini telah selesai.',
    entries: nextEntries,
  };
}

export function groupScheduleByDate(): Array<{
  date: string;
  dayLabel: string;
  entries: ExamScheduleEntry[];
}> {
  return Array.from(
    CLASS_XII_SCHEDULE.reduce((groups, entry) => {
      const group = groups.get(entry.date) ?? {
        date: entry.date,
        dayLabel: entry.dayLabel,
        entries: [],
      };
      group.entries.push(entry);
      groups.set(entry.date, group);
      return groups;
    }, new Map<string, { date: string; dayLabel: string; entries: ExamScheduleEntry[] }>()),
  ).map(([, group]) => group);
}

