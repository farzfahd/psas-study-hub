import pkwuSource from '../../PKWU_XII_PSAS_2026_2027.md?raw';
import type { HubSubject, HubTopic } from './studyHub';
import type { PackageId, Question, QuestionOption } from '../lib/types';

const packageIds: PackageId[] = ['A', 'B', 'C', 'MOTS', 'HOTS'];
const packageTitles = [
  '1 — LOTS',
  '2 — LOTS',
  '3 — LOTS',
  '4 — MOTS',
  '5 — HOTS',
] as const;

function splitPackage(source: string, title: string): string {
  const start = source.indexOf(`PAKET ${title}`);
  if (start < 0) return '';
  const next = source.indexOf('\nPAKET ', start + 1);
  const end = next >= 0 ? next : source.indexOf('\nBAGIAN IV', start);
  return source.slice(start, end >= 0 ? end : source.length);
}

function parseOptions(block: string): { question: string; options: QuestionOption[] } {
  const lines = block.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
  const optionStart = lines.findIndex((line) => /^[A-D]\.\s+/.test(line));
  const questionLines = optionStart >= 0 ? lines.slice(0, optionStart) : lines;
  const options: QuestionOption[] = [];
  for (const line of lines.slice(optionStart >= 0 ? optionStart : lines.length)) {
    const match = line.match(/^([A-D])\.\s+(.+)$/);
    if (match) options.push({ id: match[1] as QuestionOption['id'], text: match[2] ?? '' });
    else if (options.length > 0) options[options.length - 1]!.text += ` ${line}`;
  }
  return { question: questionLines.join(' ').trim(), options };
}

function parsePackage(source: string, packageId: PackageId): Question[] {
  const block = splitPackage(source, packageTitles[packageIds.indexOf(packageId)] ?? '');
  const [questionSource = '', keySource = ''] = block.split(/\nKunci dan pembahasan\s*\n/);
  const questionHeaders = Array.from(questionSource.matchAll(/^(\d{2})\.\s+[^\n]+$/gm));
  const questionMatches = questionHeaders.map((header, index) => ({
    number: header[1] ?? '0',
    body: questionSource.slice(
      header.index ?? 0,
      questionHeaders[index + 1]?.index ?? questionSource.length,
    ),
  }));
  const keyHeaders = Array.from(keySource.matchAll(/^Nomor\s+(\d{2})\s+—\s+Kunci:\s+([A-D])\./gm));
  const keyMatches = new Map(
    keyHeaders.map((header, index) => [
      header[1] ?? '0',
      {
        answer: header[2] ?? 'A',
        explanation: keySource
          .slice(header.index ?? 0, keyHeaders[index + 1]?.index ?? keySource.length)
          .replace(/^Nomor[^\n]+\n?/, '')
          .trim(),
      },
    ]),
  );
  return questionMatches.map((match) => {
    const number = match.number;
    const parsed = parseOptions(match.body);
    const key = keyMatches.get(number) ?? { answer: 'A', explanation: '' };
    return {
      subjectId: 'pkwu',
      id: `PKWU-${packageId}-${number}`,
      package: packageId,
      indicator_id: Number(number),
      topic: pkwuTopicTitle(Number(number)),
      type: 'single_choice',
      question: parsed.question,
      options: parsed.options,
      answer: key.answer as Question['answer'],
      explanation: key.explanation,
      difficulty: packageId === 'HOTS' ? 'Sulit' : packageId === 'MOTS' ? 'Sedang' : 'Mudah',
      cognitive_level: packageId === 'HOTS' ? 'C5' : packageId === 'MOTS' ? 'C4' : 'C2–C3',
      source_ids: ['PKWU_XII_PSAS_2026_2027'],
    };
  });
}

const topicHeadingMatches = Array.from(
  pkwuSource.slice(0, pkwuSource.indexOf('BAGIAN II')).matchAll(/^(\d+)\.\s+([^\n]+)$/gm),
);
const topicHeadings = [
  ...topicHeadingMatches.slice(0, 5),
  ...topicHeadingMatches.filter((match) => Number(match[1]) >= 6),
].slice(0, 40);

function pkwuTopicTitle(indicator: number): string {
  return topicHeadings[indicator - 1]?.[2]?.trim() ?? `Indikator PKWU ${indicator}`;
}

function materialTopics(): HubTopic[] {
  const material = pkwuSource.slice(0, pkwuSource.indexOf('BAGIAN II'));
  return topicHeadings.map((match, index) => {
    const start = match.index ?? 0;
    const next = topicHeadings[index + 1]?.index ?? material.length;
    const number = match[1] ?? `${index + 1}`;
    const title = match[2] ?? `Indikator PKWU ${number}`;
    return {
      slug: `pkwu-${number}`,
      title: title.trim(),
      summary: `Materi PKWU tentang ${title.trim()}.`,
      indicatorLabel: `Indikator ${number}`,
      markdown: material.slice(start, next).trim(),
    };
  });
}

const topics = materialTopics();

export const PKWU_SUBJECT: HubSubject = {
  subjectId: 'pkwu',
  name: 'PKWU',
  grade: 'Kelas XII',
  semester: 'Semester Ganjil',
  academicYear: '2026/2027',
  description: 'Produksi, peluang usaha, pemasaran, kemasan, BMC, SWOT, dan analisis keuangan usaha.',
  status: 'available',
  version: 'pkwu-xii-2026-12-05',
  indicatorCount: 40,
  optionCount: 4,
  topicCount: topics.length,
  packageIds,
  topics,
  questions: {
    A: parsePackage(pkwuSource, 'A'),
    B: parsePackage(pkwuSource, 'B'),
    C: parsePackage(pkwuSource, 'C'),
    MOTS: parsePackage(pkwuSource, 'MOTS'),
    HOTS: parsePackage(pkwuSource, 'HOTS'),
  },
};

