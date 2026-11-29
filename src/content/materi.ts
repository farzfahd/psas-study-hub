import latestMaterial from '../../NEW/subject_modules/pai-xii/MATERI_PAI_XII.md?raw';
import type { MateriSection, MateriTable, MateriTopic } from '../lib/types';

/**
 * Materi runtime berasal dari modul terbaru di NEW.
 * Parser kecil ini menjaga markdown sebagai sumber editorial, lalu mengubah
 * bab dan subindikator menjadi struktur yang dapat dinavigasi UI.
 */

type TopicMeta = Omit<MateriTopic, 'sections' | 'references'>;

const TOPIC_META: TopicMeta[] = [
  {
    slug: 'memelihara-kehidupan',
    title: 'Q.S. al-Mā’idah/5:32 — memelihara kehidupan manusia',
    summary: 'Kandungan ayat, larangan kekerasan, nilai kemanusiaan, dan penerapannya.',
    externalSource: false,
    indicatorRange: [1, 8],
    sourceIds: ['PAI_XI_BAB6'],
  },
  {
    slug: 'syuabul-iman',
    title: 'Syu’abul Iman — cabang-cabang iman',
    summary: '77 cabang iman, tiga ranah, karakter orang beriman, dan penerapannya.',
    externalSource: false,
    indicatorRange: [9, 16],
    sourceIds: ['PAI_X', 'PAI_XI_BAB2', 'PAI_XI_BAB7'],
  },
  {
    slug: 'silaturahmi-tetangga',
    title: 'Silaturahmi dan adab bertetangga',
    summary: 'Hukum silaturahmi, toleransi, hak tetangga, dan adab hidup bermasyarakat.',
    externalSource: true,
    indicatorRange: [17, 24],
    sourceIds: ['FATWA_SILATURAHMI', 'NU_TETANGGA', 'KEMENAG_SILATURAHMI'],
  },
  {
    slug: 'pernikahan-islam',
    title: 'Ketentuan pernikahan dalam Islam',
    summary: 'Pengertian, hukum, tujuan, rukun, hak-kewajiban, talak, iddah, dan rujuk.',
    externalSource: false,
    indicatorRange: [25, 32],
    sourceIds: ['PAI_XI_BAB9'],
  },
  {
    slug: 'organisasi-islam-indonesia',
    title: 'Peran organisasi Islam di Indonesia',
    summary: 'Sarekat Islam, Muhammadiyah, NU, PERSIS, tokoh, dan keteladanan perjuangan.',
    externalSource: false,
    indicatorRange: [33, 40],
    sourceIds: ['PAI_XII_BAB10', 'PERSIS_HISTORY', 'SDI_HISTORY'],
  },
];

function cleanInline(value: string): string {
  return value
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/__(.*?)__/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .trim();
}

function chapterLines(chapterNumber: number): string[] {
  const lines = latestMaterial.split(/\r?\n/);
  const start = lines.findIndex((line) => line.startsWith(`# Bab ${chapterNumber} `));
  const next = lines.findIndex((line, index) => index > start && line.startsWith('# Bab '));
  const end =
    next === -1
      ? lines.findIndex((line, index) => index > start && line === '# Peta Cepat 40 Indikator')
      : next;
  return lines.slice(start + 1, end === -1 ? lines.length : end);
}

function parseSections(chapterNumber: number): MateriSection[] {
  const sections: MateriSection[] = [];
  let current: MateriSection | null = null;
  let paragraphLines: string[] = [];
  let tableLines: string[] = [];

  const parseTable = (lines: string[]): MateriTable | null => {
    const rows = lines
      .filter((line) => line.trim().startsWith('|'))
      .map((line) =>
        line
          .trim()
          .replace(/^\||\|$/g, '')
          .split('|')
          .map((cell) => cleanInline(cell.trim())),
      );
    if (rows.length < 2) return null;
    const headers = rows[0] ?? [];
    const body = rows.slice(2).filter((row) => row.some(Boolean));
    return headers.length > 0 && body.length > 0 ? { headers, rows: body } : null;
  };

  const flushTable = (): void => {
    if (!current || tableLines.length === 0) return;
    const table = parseTable(tableLines);
    if (table) current.tables = [...(current.tables ?? []), table];
    tableLines = [];
  };

  const flushParagraph = (): void => {
    if (!current || paragraphLines.length === 0) return;
    const text = cleanInline(paragraphLines.join(' '));
    if (text) current.paragraphs = [...(current.paragraphs ?? []), text];
    paragraphLines = [];
  };
  const flushSection = (): void => {
    flushParagraph();
    flushTable();
    if (current && (current.heading || current.paragraphs?.length || current.points?.length)) {
      sections.push(current);
    }
    current = null;
  };

  for (const rawLine of chapterLines(chapterNumber)) {
    const line = rawLine.trim();
    if (line.startsWith('## ') || line.startsWith('### ')) {
      flushSection();
      current = {
        heading: cleanInline(line.replace(/^#{2,3}\s+/, '')),
        level: line.startsWith('### ') ? 3 : 2,
      };
      continue;
    }
    if (!current) continue;
    if (line.startsWith('|')) {
      flushParagraph();
      tableLines.push(line);
      continue;
    }
    if (/^\d+[.)]\s+/.test(line)) {
      flushParagraph();
      flushTable();
      current.ordered = [...(current.ordered ?? []), cleanInline(line.replace(/^\d+[.)]\s+/, ''))];
      continue;
    }
    if (line.startsWith('- ') || line.startsWith('* ')) {
      flushParagraph();
      flushTable();
      current.points = [
        ...(current.points ?? []),
        { text: cleanInline(line.replace(/^[-*]\s+/, '')) },
      ];
      continue;
    }
    if (line === '' || line.startsWith('---')) {
      flushParagraph();
      flushTable();
      continue;
    }
    if (line.startsWith('> ')) {
      flushParagraph();
      flushTable();
      current.callouts = [...(current.callouts ?? []), cleanInline(line.slice(2))];
      continue;
    }
    flushTable();
    paragraphLines.push(line);
  }
  flushSection();
  return sections;
}

export const MATERI_TOPICS: MateriTopic[] = TOPIC_META.map((meta, index) => ({
  ...meta,
  sections: parseSections(index + 1),
  references: ['MATERI_PAI_XII.md — modul terbaru pada folder NEW.', ...meta.sourceIds],
}));

export function getMateriTopic(slug: string): MateriTopic | undefined {
  return MATERI_TOPICS.find((topic) => topic.slug === slug);
}

