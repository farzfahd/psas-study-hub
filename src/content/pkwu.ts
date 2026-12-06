import pkwuMaterial from '../../PKWU_MATERI_XII_2026_2027.md?raw';
import pkwuQuestions from '../../PKWU_BANK_SOAL_XII_2026_2027.md?raw';
import type { HubSubject, HubTopic } from './studyHub';
import type { MateriTable, PackageId, Question, QuestionOption } from '../lib/types';

const packageIds: PackageId[] = ['A', 'B', 'C', 'MOTS', 'HOTS'];
const packageHeadings = ['Paket 1 — LOTS / Reguler', 'Paket 2 — LOTS / Reguler', 'Paket 3 — LOTS / Reguler', 'Paket 4 — MOTS', 'Paket 5 — HOTS'] as const;

function splitAtHeadings(source: string, headings: readonly string[]): string[] {
  const matches = headings.map((heading) => ({ heading, index: source.indexOf(heading) })).filter((item) => item.index >= 0).sort((a, b) => a.index - b.index);
  return matches.map((item, index) => source.slice(item.index, matches[index + 1]?.index ?? source.length));
}

function parseQuestionBlock(block: string, number: string, packageId: PackageId): Question {
  const questionMatch = block.match(/^Soal \d+\s+—\s+([^\n]+)\n([\s\S]*?)(?=\nKunci jawaban:)/m);
  const questionBody = questionMatch?.[2]?.trim() ?? '';
  const key = block.match(/Kunci jawaban:\s*([A-E])/i)?.[1] ?? 'A';
  const explanation = block.split(/\nPembahasan:\s*\n/i)[1]?.trim() ?? '';
  const lines = questionBody.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
  const tableLines = lines.filter((line) => line.includes('\t'));
  const questionLines = lines.filter((line) => !line.includes('\t'));
  const firstOption = questionLines.findIndex((line) => /^[A-E]\.\s+/.test(line));
  const promptLines = firstOption >= 0 ? questionLines.slice(0, firstOption) : questionLines;
  const options: QuestionOption[] = [];
  for (const line of questionLines.slice(firstOption >= 0 ? firstOption : questionLines.length)) {
    const match = line.match(/^([A-E])\.\s+(.+)$/);
    if (match) options.push({ id: match[1] as QuestionOption['id'], text: match[2] ?? '' });
    else if (options.length > 0) options[options.length - 1]!.text += ` ${line}`;
  }
  const questionTable: MateriTable | undefined = tableLines.length >= 2 ? { headers: tableLines[0]!.split('\t'), rows: tableLines.slice(1).map((line) => line.split('\t')) } : undefined;
  return {
    subjectId: 'pkwu', id: `PKWU-${packageId}-${number.padStart(2, '0')}`, package: packageId, indicator_id: Number(number), topic: `Indikator PKWU ${number}`, type: 'single_choice', question: promptLines.join(' '), options,
    answer: key as Question['answer'], explanation, difficulty: packageId === 'HOTS' ? 'Sulit' : packageId === 'MOTS' ? 'Sedang' : 'Mudah', cognitive_level: questionMatch?.[1] ?? '-', source_ids: ['PKWU_MATERI_XII_2026_2027', 'PKWU_BANK_SOAL_XII_2026_2027'], ...(questionTable ? { questionTable } : {}),
  };
}

function parsePackage(source: string, packageId: PackageId): Question[] {
  const heading = packageHeadings[packageIds.indexOf(packageId)];
  const packageBlock = splitAtHeadings(source, packageHeadings)[packageIds.indexOf(packageId)] ?? '';
  const questionHeaders = Array.from(packageBlock.matchAll(/^Soal (\d+)\s+—\s+[^\n]+$/gm));
  return questionHeaders.map((header, index) => parseQuestionBlock(packageBlock.slice(header.index ?? 0, questionHeaders[index + 1]?.index ?? packageBlock.length), header[1] ?? '0', packageId));
}

const chapterHeadings = Array.from(pkwuMaterial.matchAll(/^BAB \d+ — [^\n]+$/gm));
const topics: HubTopic[] = chapterHeadings.map((heading, index) => {
  const start = heading.index ?? 0;
  const end = chapterHeadings[index + 1]?.index ?? pkwuMaterial.length;
  const title = heading[0] ?? `Bab ${index + 1}`;
  return { slug: `pkwu-bab-${index + 1}`, title, summary: `Materi PKWU berdasarkan ${title.toLowerCase()}.`, indicatorLabel: `Bab ${index + 1}`, markdown: pkwuMaterial.slice(start, end).trim() };
});

export const PKWU_SUBJECT: HubSubject = {
  subjectId: 'pkwu', name: 'PKWU', grade: 'Kelas XII', semester: 'Semester Ganjil', academicYear: '2026/2027', description: 'Kewirausahaan, produksi, pemasaran, kemasan, proposal usaha, dan keuangan.', status: 'available', version: 'pkwu-xii-2026-12-06', indicatorCount: 40, topicCount: topics.length, packageIds, topics,
  questions: { A: parsePackage(pkwuQuestions, 'A'), B: parsePackage(pkwuQuestions, 'B'), C: parsePackage(pkwuQuestions, 'C'), MOTS: parsePackage(pkwuQuestions, 'MOTS'), HOTS: parsePackage(pkwuQuestions, 'HOTS') },
};

