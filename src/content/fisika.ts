import physicsQuestions from '../../Materi Soal New/Bank_Soal_Fisika_XII_PSAS_Ganjil.md?raw';
import physicsMaterial from '../../Materi Soal New/Materi_Fisika_XII_PSAS_Ganjil.md?raw';
import type { HubSubject, HubTopic } from './studyHub';
import type { MateriTable, PackageId, Question, QuestionOption } from '../lib/types';

const packageIds: PackageId[] = ['A', 'B', 'C', 'MOTS', 'HOTS'];
const diagrams = import.meta.glob('../../Materi Soal New/diagram_fisika/Paket_*.svg', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

function diagramUrl(fileName: string): string | undefined {
  const entry = Object.entries(diagrams).find(([path]) => path.endsWith(`/${fileName}`));
  return entry?.[1];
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

function option(text: string): QuestionOption {
  return { id: text[0] as QuestionOption['id'], text: text.slice(3).trim() };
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
  if (rows.length < 3) return undefined;
  return { headers: rows[0] ?? [], rows: rows.slice(2) };
}

function readStimuli(source: string, packageId: PackageId) {
  const matches = Array.from(source.matchAll(/^## Stimulus ([^\n]+)$/gm));
  return matches.map((match, index) => {
    const fullBlock = source.slice(match.index ?? 0, matches[index + 1]?.index ?? source.length);
    // Stimulus hanya berakhir sebelum soal pertama; kunci dan pembahasan tidak boleh ikut.
    const firstQuestion = fullBlock.search(/^### Soal \d+$/m);
    const block = firstQuestion >= 0 ? fullBlock.slice(0, firstQuestion) : fullBlock;
    const range = block.match(/soal\s+(\d+)\s*[–-]\s*(\d+)/i);
    const heading = match[1]?.trim() ?? 'Stimulus';
    const body = block
      .replace(/^## Stimulus[^\n]*\n?/i, '')
      .replace(/\*\*Gunakan stimulus[^*]*\*\*\.?/i, '')
      .trim();
    return {
      id: `fisika-${packageId}-${index + 1}`,
      packageId,
      title: heading,
      kind: 'text' as const,
      paragraphs: body.split(/\n\s*\n/).filter(Boolean),
      questionNumbers: range
        ? Array.from(
            { length: Number(range[2]) - Number(range[1]) + 1 },
            (_, offset) => Number(range[1]) + offset,
          )
        : [],
    };
  });
}

function parsePackage(source: string, packageId: PackageId): Question[] {
  const matches = Array.from(source.matchAll(/^### Soal (\d+)$/gm));
  return matches.map((match, index) => {
    const block = source
      .slice((match.index ?? 0) + match[0].length, matches[index + 1]?.index ?? source.length)
      .trim();
    const optionStart = block.search(/^[A-E]\.\s+/m);
    const beforeOptions = optionStart >= 0 ? block.slice(0, optionStart) : block;
    const imageMatch = beforeOptions.match(/!\[[^\]]*\]\(([^)]+)\)/);
    const questionTable = readTable(beforeOptions);
    const question = beforeOptions
      .replace(/!\[[^\]]*\]\([^)]+\)/g, '')
      .replace(/^\|.*\|\s*$/gm, '')
      .replace(/\*\*Stimulus[^*]*\*\*:?/gi, '')
      .trim();
    const optionBlock = optionStart >= 0 ? block.slice(optionStart) : '';
    const options = Array.from(optionBlock.matchAll(/^([A-E])\.\s+(.+)$/gm)).map((item) =>
      option(`${item[1]}. ${item[2]}`),
    );
    const answer = block.match(/\*\*Kunci:\*\*\s*([A-E])/)?.[1] ?? 'A';
    const explanation = (block.match(/\*\*Pembahasan:\*\*([\s\S]*)$/)?.[1] ?? '')
      .replace(/\n{3,}/g, '\n\n')
      .trim();
    return {
      subjectId: 'fisika',
      id: `FISIKA-${packageId}-${String(match[1]).padStart(2, '0')}`,
      package: packageId,
      indicator_id: Number(match[1]),
      topic: `Fisika XII · soal ${match[1]}`,
      type: 'single_choice',
      question,
      options,
      answer: answer as Question['answer'],
      explanation: explanation || 'Pembahasan tersedia pada sumber soal Fisika XII.',
      difficulty: packageId === 'HOTS' ? 'Sulit' : packageId === 'MOTS' ? 'Sedang' : 'Mudah',
      cognitive_level: packageId === 'HOTS' ? 'C5' : packageId === 'MOTS' ? 'C4' : 'C3',
      source_ids: ['FISIKA_XII_PSAS_GANJIL_2026_2027'],
      imageSrc: imageMatch?.[1] ? diagramUrl(imageMatch[1].split('/').pop() ?? '') : undefined,
      imageAlt: imageMatch?.[0]?.match(/!\[([^\]]+)/)?.[1],
      questionTable,
    };
  });
}

const packageBlocks = split(physicsQuestions, /^# Paket (.+)$/gm);
const packageSource = (packageId: PackageId): string => {
  const key = packageId === 'MOTS' ? 'D' : packageId === 'HOTS' ? 'E' : packageId;
  return (
    packageBlocks.get(
      key === 'A'
        ? 'A — Reguler Dasar (LOTS dominan)'
        : key === 'B'
          ? 'B — Reguler Aplikatif (LOTS–MOTS)'
          : key === 'C'
            ? 'C — Reguler Campuran (MOTS dominan)'
            : key === 'D'
              ? 'D — MOTS (Penerapan dan Analisis)'
              : 'E — HOTS (Analisis dan Evaluasi)',
    ) ?? ''
  );
};

function materialTopics(): HubTopic[] {
  const chapters = Array.from(physicsMaterial.matchAll(/^# (BAB \d+[^\n]*)$/gm));
  return chapters.map((chapter, index) => ({
    slug: `fisika-${index + 1}`,
    title: (chapter[1] ?? `BAB ${index + 1}`).replace(/^BAB \d+\s*[—-]\s*/i, '').trim(),
    summary: `Materi Fisika XII untuk bab ${index + 1} dan indikator PSAS terkait.`,
    indicatorLabel: `Bab ${index + 1}`,
    markdown: physicsMaterial
      .slice(chapter.index ?? 0, chapters[index + 1]?.index ?? physicsMaterial.length)
      .trim(),
  }));
}

export const FISIKA_SUBJECT: HubSubject = {
  subjectId: 'fisika',
  name: 'Fisika',
  grade: 'Kelas XII',
  semester: 'Semester Ganjil',
  academicYear: '2026/2027',
  description: 'Listrik, medan magnet, induksi elektromagnetik, transformator, dan arus AC.',
  status: 'available',
  version: 'materi-soal-new-2026-12-01',
  indicatorCount: 35,
  topicCount: 5,
  packageIds,
  topics: materialTopics(),
  stimuli: packageIds.flatMap((packageId) => readStimuli(packageSource(packageId), packageId)),
  questions: {
    A: parsePackage(packageSource('A'), 'A'),
    B: parsePackage(packageSource('B'), 'B'),
    C: parsePackage(packageSource('C'), 'C'),
    MOTS: parsePackage(packageSource('MOTS'), 'MOTS'),
    HOTS: parsePackage(packageSource('HOTS'), 'HOTS'),
  },
};

