import historyQuestions from '../../Materi Soal New/bank_soal_sejarah_indonesia_5_paket.md?raw';
import historyMaterial from '../../Materi_Sejarah_Kelas_XII_Bab_1-2_Edisi_Mendalam.md?raw';
import type { HubSubject, HubTopic } from './studyHub';
import type { PackageId, Question, QuestionOption } from '../lib/types';

type HistoryPackage = 'A' | 'B' | 'C' | 'MOTS' | 'HOTS';

const packageIds: HistoryPackage[] = ['A', 'B', 'C', 'MOTS', 'HOTS'];

function splitByHeading(source: string, pattern: RegExp): Map<string, string> {
  const matches = Array.from(source.matchAll(pattern));
  return new Map(
    matches.map((match, index) => {
      const start = match.index ?? 0;
      const end = matches[index + 1]?.index ?? source.length;
      return [match[1]?.trim() ?? '', source.slice(start, end)];
    }),
  );
}

function packageLabel(id: HistoryPackage): string {
  return id === 'MOTS' ? 'Paket 4 · MOTS' : id === 'HOTS' ? 'Paket 5 · HOTS' : `Paket ${id}`;
}

function normalizeOption(text: string): QuestionOption {
  return {
    id: text[0] as QuestionOption['id'],
    text: text.slice(3).trim(),
  };
}

function parsePackage(source: string, packageId: HistoryPackage): Question[] {
  const questionMatches = Array.from(source.matchAll(/^###\s+(\d+)\.\s+(.+)$/gm));
  return questionMatches.map((match, index) => {
    const start = (match.index ?? 0) + match[0].length;
    const end = questionMatches[index + 1]?.index ?? source.length;
    const block = source.slice(start, end).trim();
    const heading = match[2]?.trim() ?? '';
    const levelMatch = heading.match(/\s+—\s+(C[3-5])$/);
    const topic = heading.replace(/\s+—\s+C[3-5]$/, '').trim();
    const firstOption = block.search(/^A\.\s+/m);
    const question = (firstOption >= 0 ? block.slice(0, firstOption) : block)
      .replace(/\s*\n\s*$/, '')
      .trim();
    const optionSection = firstOption >= 0 ? block.slice(firstOption) : '';
    const options = Array.from(optionSection.matchAll(/^([A-E])\.\s+(.+)$/gm)).map((option) =>
      normalizeOption(`${option[1]}. ${option[2]}`),
    );
    const key = block.match(/\*\*Kunci:\s*([A-E])\*\*/)?.[1] ?? 'A';
    const explanationStart = block.search(/\*\*Pembahasan/);
    const explanation = (
      explanationStart >= 0 ? block.slice(explanationStart) : 'Pembahasan tersedia di sumber.'
    )
      .replace(/^\*\*Pembahasan[^*]*\*\*:?\s*/i, '')
      .trim();
    return {
      subjectId: 'sejarah-indonesia',
      id: `SEJARAH-${packageId}-${String(match[1]).padStart(2, '0')}`,
      package: packageId,
      indicator_id: Number(match[1]),
      topic,
      type: 'single_choice',
      question,
      options,
      answer: key as Question['answer'],
      explanation,
      difficulty: packageId === 'HOTS' ? 'Sulit' : 'Sedang',
      cognitive_level: levelMatch?.[1] ?? 'C3',
      source_ids: ['SEJARAH_INDONESIA_1945_1965'],
    };
  });
}

function materialTopics(): HubTopic[] {
  const chapters = splitByHeading(historyMaterial, /^# (BAB \d+[^\n]*)$/gm);
  return Array.from(chapters.entries()).map(([heading, markdown], index) => ({
    slug: `sejarah-${index + 1}`,
    title: heading.replace(/^BAB \d+\s*[—-]\s*/, '').trim(),
    summary:
      'Materi mendalam Sejarah Indonesia Kelas XII dengan uraian kronologis, analisis sebab-akibat, dan pengayaan kisi-kisi.',
    indicatorLabel: `Bab ${index + 1}`,
    markdown: markdown.trim(),
  }));
}

const packages = splitByHeading(historyQuestions, /^# Paket (.+)$/gm);
const questions = Object.fromEntries(
  packageIds.map((packageId) => {
    const sourceKey =
      packageId === 'A'
        ? 'Reguler 1'
        : packageId === 'B'
          ? 'Reguler 2'
          : packageId === 'C'
            ? 'Reguler 3'
            : packageId;
    return [packageId, parsePackage(packages.get(sourceKey) ?? '', packageId)];
  }),
) as Record<PackageId, Question[]>;

export const SEJARAH_INDONESIA_SUBJECT: HubSubject = {
  subjectId: 'sejarah-indonesia',
  name: 'Sejarah Indonesia',
  grade: 'Kelas XII',
  semester: 'Semester Ganjil',
  academicYear: '2026/2027',
  description:
    'Sejarah Indonesia 1945–1966: perjuangan mempertahankan kemerdekaan serta demokrasi liberal hingga demokrasi terpimpin.',
  status: 'available',
  version: 'materi-sejarah-mendalam-2026-12-03',
  indicatorCount: 40,
  topicCount: materialTopics().length,
  packageIds,
  topics: materialTopics(),
  questions,
};

export function getSejarahIndonesiaPackageLabel(packageId: PackageId): string {
  return packageIds.includes(packageId as HistoryPackage)
    ? packageLabel(packageId as HistoryPackage)
    : `Paket ${packageId}`;
}

