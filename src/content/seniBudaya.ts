import artSource from '../../kimia_xii_pack/bank_soal_seni_rupa_200_soal.md?raw';
import artMaterial from '../../kimia_xii_pack/materi_seni_rupa.md?raw';
import type { HubSubject, HubTopic } from './studyHub';
import type { MateriTable, PackageId, Question, QuestionOption } from '../lib/types';

const packageIds: PackageId[] = ['A', 'B', 'C', 'MOTS', 'HOTS'];

function packageHeading(id: PackageId): string {
  return id === 'A'
    ? '1 — REGULER (LOTS)'
    : id === 'B'
      ? '2 — REGULER (LOTS)'
      : id === 'C'
        ? '3 — REGULER (LOTS)'
        : id === 'MOTS'
          ? '4 — MOTS'
          : '5 — HOTS';
}

function split(source: string, pattern: RegExp): Map<string, string> {
  const matches = Array.from(source.matchAll(pattern));
  return new Map(
    matches.map((match, index) => [
      match[1]?.trim() ?? '',
      source.slice(match.index ?? 0, matches[index + 1]?.index ?? source.length),
    ]),
  );
}

function readTable(source: string): MateriTable | undefined {
  const rows = source
    .split(/\r?\n/)
    .filter((line) => line.trim().startsWith('|'))
    .map((line) =>
      line
        .trim()
        .replace(/^\||\|$/g, '')
        .split('|')
        .map((cell) => cell.trim()),
    );
  return rows.length >= 3 ? { headers: rows[0] ?? [], rows: rows.slice(2) } : undefined;
}

function option(value: string): QuestionOption {
  return { id: value[0] as QuestionOption['id'], text: value.slice(3).trim() };
}

function parsePackage(source: string, packageId: PackageId): Question[] {
  const packageBlock = split(source, /^# PAKET (.+)$/gm).get(packageHeading(packageId)) ?? '';
  const sections = packageBlock.split(/^## Bagian II — Kunci dan pembahasan$/m);
  const questionSource = sections[0] ?? '';
  const keySource = sections[1] ?? '';
  const questionBlocks = split(questionSource, /^### (\d+)\.\s+(.+)$/gm);
  const keyBlocks = split(keySource, /^### (\d+)\. Kunci:\s+\*\*([A-E])\*\* — (.+)$/gm);
  return Array.from(questionBlocks.entries()).map(([number, block]) => {
    const firstOption = block.search(/^- \*\*[A-E]\.\*\*/m);
    const beforeOptions = firstOption >= 0 ? block.slice(0, firstOption) : block;
    const question = beforeOptions.replace(/^### \d+\.\s+[^\n]+\n?/m, '').trim();
    const options = Array.from(
      (firstOption >= 0 ? block.slice(firstOption) : '').matchAll(/^- \*\*([A-E])\.\*\*\s+(.+)$/gm),
    ).map((match) => option(`${match[1]}. ${match[2]}`));
    const keyBlock = keyBlocks.get(number) ?? '';
    const keyMatch = keyBlock.match(/^### \d+\. Kunci:\s+\*\*([A-E])\*\* — (.+)$/m);
    const answer = keyMatch?.[1] ?? 'A';
    const explanation = keyBlock.replace(/^###[^\n]+\n?/, '').trim();
    const topic = keyMatch?.[2] ?? 'Seni Rupa';
    return {
      subjectId: 'seni-budaya',
      id: `SENI-RUPA-${packageId}-${String(number).padStart(2, '0')}`,
      package: packageId,
      indicator_id: Number(number),
      topic,
      type: 'single_choice',
      question,
      options,
      answer: answer as Question['answer'],
      explanation: explanation || 'Pembahasan tersedia pada sumber soal Seni Rupa.',
      difficulty: packageId === 'HOTS' ? 'Sulit' : packageId === 'MOTS' ? 'Sedang' : 'Mudah',
      cognitive_level: packageId === 'HOTS' ? 'C5' : packageId === 'MOTS' ? 'C4' : 'C2–C4',
      source_ids: ['SENI_RUPA_XII_2026_2027'],
    };
  });
}

function materialTopics(): HubTopic[] {
  const sections = split(artMaterial, /^# ([A-D])\.\s+(.+)$/gm);
  return Array.from(sections.entries()).map(([label, markdown]) => ({
    slug: `seni-rupa-${label.toLowerCase()}`,
    title: markdown.match(/^# [A-D]\.\s+(.+)$/)?.[1] ?? `Bagian ${label}`,
    summary: `Materi Seni Budaya tentang ${label === 'A' ? 'seni lukis' : label === 'B' ? 'seni grafis' : label === 'C' ? 'reklame' : 'seni kerajinan batik'}.`,
    indicatorLabel: `Bagian ${label}`,
    markdown: markdown.trim(),
  }));
}

export const SENI_BUDAYA_SUBJECT: HubSubject = {
  subjectId: 'seni-budaya',
  name: 'Seni Budaya (Seni Rupa)',
  grade: 'Kelas XII',
  semester: 'Semester Ganjil',
  academicYear: '2026/2027',
  description: 'Seni lukis, seni grafis, reklame, dan seni kerajinan batik.',
  status: 'available',
  version: 'seni-rupa-2026-12-03',
  indicatorCount: 40,
  topicCount: materialTopics().length,
  packageIds,
  topics: materialTopics(),
  questions: {
    A: parsePackage(artSource, 'A'),
    B: parsePackage(artSource, 'B'),
    C: parsePackage(artSource, 'C'),
    MOTS: parsePackage(artSource, 'MOTS'),
    HOTS: parsePackage(artSource, 'HOTS'),
  },
};

