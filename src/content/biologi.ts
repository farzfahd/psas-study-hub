import biologySource from '../../Biologi_XII_PSAS_2026_2027.md?raw';
import type { HubSubject, HubTopic } from './studyHub';
import type { PackageId, Question, QuestionOption } from '../lib/types';

const packageIds: PackageId[] = ['A', 'B', 'C', 'MOTS', 'HOTS'];

function packageName(id: PackageId): string {
  return id === 'A'
    ? '1 — LOTS'
    : id === 'B'
      ? '2 — LOTS'
      : id === 'C'
        ? '3 — LOTS'
        : id === 'MOTS'
          ? '4 — MOTS'
          : '5 — HOTS';
}

function splitBy(source: string, pattern: RegExp): Map<string, string> {
  const matches = Array.from(source.matchAll(pattern));
  return new Map(
    matches.map((match, index) => [
      match[1]?.trim() ?? '',
      source.slice(match.index ?? 0, matches[index + 1]?.index ?? source.length),
    ]),
  );
}

function option(value: string): QuestionOption {
  return { id: value[0] as QuestionOption['id'], text: value.slice(3).trim() };
}

function parsePackage(source: string, packageId: PackageId): Question[] {
  const packageBlock =
    splitBy(source, /^PAKET (\d+\s+—\s+[^\n]+)$/gm).get(packageName(packageId)) ?? '';
  const sections = packageBlock.split(/^Kunci dan pembahasan — PAKET \d+$/m);
  const questionSource = sections[0] ?? '';
  const keySource = sections[1] ?? '';
  const questionBlocks = splitBy(questionSource, /^Soal (\d+)\.\s+(.+)$/gm);
  const keyBlocks = splitBy(keySource, /^Soal (\d+) — kunci ([A-E])$/gm);
  return Array.from(questionBlocks.entries()).map(([number, block]) => {
    const firstOption = block.search(/^([A-E])\.\s+/m);
    const beforeOptions = firstOption >= 0 ? block.slice(0, firstOption) : block;
    const heading =
      questionSource.match(new RegExp(`^Soal ${number}\\.\\s+([^\\n]+)$`, 'm'))?.[1] ??
      'Biologi XII';
    const question = beforeOptions.replace(/^Soal \d+\.\s+[^\n]+\n?/m, '').trim();
    const options = Array.from(
      (firstOption >= 0 ? block.slice(firstOption) : '').matchAll(/^([A-E])\.\s+(.+)$/gm),
    ).map((match) => option(`${match[1]}. ${match[2]}`));
    const keyBlock = keyBlocks.get(number) ?? '';
    const answer = keyBlock.match(/^Soal \d+ — kunci ([A-E])$/m)?.[1] ?? 'A';
    const explanation = keyBlock.replace(/^Soal[^\n]+\n?/, '').trim();
    return {
      subjectId: 'biologi',
      id: `BIOLOGI-${packageId}-${String(number).padStart(2, '0')}`,
      package: packageId,
      indicator_id: Number(number),
      topic: heading,
      type: 'single_choice',
      question,
      options,
      answer: answer as Question['answer'],
      explanation: explanation || 'Pembahasan tersedia pada sumber modul Biologi XII.',
      difficulty: packageId === 'HOTS' ? 'Sulit' : packageId === 'MOTS' ? 'Sedang' : 'Mudah',
      cognitive_level: packageId === 'HOTS' ? 'C5' : packageId === 'MOTS' ? 'C4' : 'C2–C3',
      source_ids: ['BIOLOGI_XII_PSAS_2026_2027'],
    };
  });
}

function materialTopics(): HubTopic[] {
  const material = biologySource.split(/^BAGIAN II — BANK SOAL$/m)[0] ?? biologySource;
  const chapters = splitBy(material, /^(\d+)\.\s+([^\n]+)$/gm);
  return Array.from(chapters.entries())
    .filter(([heading]) => Number(heading) <= 8)
    .map(([number, markdown]) => ({
      slug: `biologi-${number}`,
      title: markdown.match(new RegExp(`^${number}\\.\\s+([^\\n]+)$`, 'm'))?.[1] ?? `Bab ${number}`,
      summary: `Materi Biologi XII tentang bab ${number} dengan konsep inti, perbandingan, proses, dan analisis.`,
      indicatorLabel: `Bab ${number}`,
      markdown: markdown.trim(),
    }));
}

export const BIOLOGI_SUBJECT: HubSubject = {
  subjectId: 'biologi',
  name: 'Biologi',
  grade: 'Kelas XII',
  semester: 'Semester Ganjil',
  academicYear: '2026/2027',
  description: 'Enzim, metabolisme, genetika, sintesis protein, mutasi, dan pembelahan sel.',
  status: 'available',
  version: 'biologi-xii-2026-12-05',
  indicatorCount: 40,
  topicCount: materialTopics().length,
  packageIds,
  topics: materialTopics(),
  questions: {
    A: parsePackage(biologySource, 'A'),
    B: parsePackage(biologySource, 'B'),
    C: parsePackage(biologySource, 'C'),
    MOTS: parsePackage(biologySource, 'MOTS'),
    HOTS: parsePackage(biologySource, 'HOTS'),
  },
};

