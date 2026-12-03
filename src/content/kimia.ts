import chemistryA from '../../kimia_xii_pack/kimia_xii_delivery/Paket_A_Kimia_XII_PSAS.md?raw';
import chemistryB from '../../kimia_xii_pack/kimia_xii_delivery/Paket_B_Kimia_XII_PSAS.md?raw';
import chemistryC from '../../kimia_xii_pack/kimia_xii_delivery/Paket_C_Kimia_XII_PSAS.md?raw';
import chemistryD from '../../kimia_xii_pack/kimia_xii_delivery/Paket_D_Kimia_XII_PSAS.md?raw';
import chemistryE from '../../kimia_xii_pack/kimia_xii_delivery/Paket_E_Kimia_XII_PSAS.md?raw';
import chemistryMaterial from '../../kimia_xii_pack/kimia_xii_delivery/Materi_Kimia_XII_PSAS_Ganjil.md?raw';
import type { HubSubject, HubTopic } from './studyHub';
import type { MateriTable, PackageId, Question, QuestionOption } from '../lib/types';

const packageIds: PackageId[] = ['A', 'B', 'C', 'MOTS', 'HOTS'];
const packageSources: Record<PackageId, string> = {
  A: chemistryA,
  B: chemistryB,
  C: chemistryC,
  MOTS: chemistryD,
  HOTS: chemistryE,
};
const diagrams = import.meta.glob('../../kimia_xii_pack/kimia_xii_delivery/diagram_kimia/*.svg', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

function splitByHeading(source: string, pattern: RegExp): Map<string, string> {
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

function normalizeOption(value: string): QuestionOption {
  return { id: value[0] as QuestionOption['id'], text: value.slice(3).trim() };
}

function parsePackage(source: string, packageId: PackageId): Question[] {
  const blocks = splitByHeading(source, /^## Soal (\d+) — ([^\n]+)$/gm);
  return Array.from(blocks.entries()).map(([number, block]) => {
    const firstOption = block.search(/^([A-E])\.\s+/m);
    const beforeOptions = firstOption >= 0 ? block.slice(0, firstOption) : block;
    const imageMatch = beforeOptions.match(/!\[[^\]]*\]\(([^)]+)\)/);
    const questionTable = readTable(beforeOptions);
    const question = beforeOptions
      .replace(/^## Soal \d+ —[^\n]*\n?/m, '')
      .replace(/!\[[^\]]*\]\([^)]+\)/g, '')
      .replace(/^\|.*\|\s*$/gm, '')
      .trim();
    const optionSection = firstOption >= 0 ? block.slice(firstOption) : '';
    const options = Array.from(optionSection.matchAll(/^([A-E])\.\s+(.+)$/gm)).map((match) =>
      normalizeOption(`${match[1]}. ${match[2]}`),
    );
    const answer = block.match(/\*\*Kunci:\s*([A-E])\*\*/)?.[1] ?? 'A';
    const explanation = (block.match(/\*\*Pembahasan setiap opsi:\*\*([\s\S]*)$/)?.[1] ?? '')
      .replace(/\n{3,}/g, '\n\n')
      .trim();
    const level = block.match(/^## Soal \d+ — ([^\n]+)$/m)?.[1] ?? 'MOTS';
    return {
      subjectId: 'kimia',
      id: `KIMIA-${packageId}-${String(number).padStart(2, '0')}`,
      package: packageId,
      indicator_id: Number(number),
      topic: `Kimia XII · ${level}`,
      type: 'single_choice',
      question,
      options,
      answer: answer as Question['answer'],
      explanation: explanation || 'Pembahasan tersedia pada sumber soal Kimia XII.',
      difficulty: packageId === 'HOTS' ? 'Sulit' : packageId === 'MOTS' ? 'Sedang' : 'Mudah',
      cognitive_level: packageId === 'HOTS' ? 'C5' : packageId === 'MOTS' ? 'C4' : 'C3',
      source_ids: ['KIMIA_XII_PSAS_2026_2027'],
      imageSrc: imageMatch?.[1]
        ? Object.entries(diagrams).find(([path]) =>
            path.endsWith(`/${imageMatch[1]?.split('/').pop()}`),
          )?.[1]
        : undefined,
      imageAlt: imageMatch?.[0]?.match(/!\[([^\]]+)/)?.[1],
      questionTable,
    };
  });
}

function materialTopics(): HubTopic[] {
  const chapters = splitByHeading(chemistryMaterial, /^# (BAB \d+\.\s+[^\n]+)$/gm);
  return Array.from(chapters.entries()).map(([heading, markdown], index) => ({
    slug: `kimia-${index + 1}`,
    title: heading.replace(/^BAB \d+\.\s*/i, '').trim(),
    summary: `Materi Kimia XII untuk ${heading.toLowerCase()} dengan contoh, tabel, dan konsep inti.`,
    indicatorLabel: `Bab ${index + 1}`,
    markdown: markdown.trim(),
  }));
}

export const KIMIA_SUBJECT: HubSubject = {
  subjectId: 'kimia',
  name: 'Kimia',
  grade: 'Kelas XII',
  semester: 'Semester Ganjil',
  academicYear: '2026/2027',
  description: 'Larutan, asam-basa, kesetimbangan, sifat koligatif, redoks, dan elektrokimia.',
  status: 'available',
  version: 'kimia-xii-2026-12-03',
  indicatorCount: 35,
  topicCount: materialTopics().length,
  packageIds,
  topics: materialTopics(),
  questions: {
    A: parsePackage(packageSources.A, 'A'),
    B: parsePackage(packageSources.B, 'B'),
    C: parsePackage(packageSources.C, 'C'),
    MOTS: parsePackage(packageSources.MOTS, 'MOTS'),
    HOTS: parsePackage(packageSources.HOTS, 'HOTS'),
  },
};

