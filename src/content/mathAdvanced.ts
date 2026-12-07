import mathData from './mathAdvancedData.json';
import type { HubSubject, HubTopic } from './studyHub';
import type { Difficulty, OptionId, PackageId, Question } from '../lib/types';

const limitGraphs = import.meta.glob('../assets/mat-tl/limit-*.svg', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

function graphFor(packageId: PackageId): string | undefined {
  const suffix = packageId === 'A' || packageId === 'B' || packageId === 'C' ? packageId : packageId;
  return limitGraphs[`../assets/mat-tl/limit-${suffix}.svg`];
}

const packageIds: PackageId[] = ['A', 'B', 'C', 'MOTS', 'HOTS'];

function splitMaterial(markdown: string): HubTopic[] {
  const matches = Array.from(markdown.matchAll(/^## (BAB \d+\.\s+.+)$/gm));
  return matches.map((match, index) => {
    const start = match.index ?? 0;
    const end = matches[index + 1]?.index ?? markdown.length;
    const heading = match[1]?.trim() ?? `BAB ${index + 1}`;
    return {
      slug: `matematika-tingkat-lanjut-${index + 1}`,
      title: heading.replace(/^BAB \d+\.\s*/, '').trim(),
      summary: `Ringkasan materi Matematika Tingkat Lanjut untuk ${heading.toLowerCase()}.`,
      indicatorLabel: `Bab ${index + 1}`,
      markdown: markdown.slice(start, end).trim(),
    };
  });
}

function buildQuestions(packageId: PackageId): Question[] {
  const rawQuestions = mathData.questions[packageId];
  return rawQuestions.map((raw) => ({
    subjectId: 'matematika-tingkat-lanjut',
    id: raw.id,
    package: packageId,
    indicator_id: raw.indicator_id,
    topic: raw.topic,
    type: raw.type === 'PGK' ? 'multiple_choice' : 'single_choice',
    question: raw.question,
    options: raw.options.map((option) => ({ id: option.id as OptionId, text: option.text })),
    answer: Array.isArray(raw.answer) ? (raw.answer as OptionId[]) : (raw.answer as OptionId),
    explanation: raw.explanation,
    difficulty: packageId === 'HOTS' ? ('Sulit' as Difficulty) : ('Sedang' as Difficulty),
    cognitive_level: packageId === 'HOTS' ? 'C5' : packageId === 'MOTS' ? 'C4' : 'C3',
    source_ids: raw.source_ids,
    ...(raw.indicator_id === 1 && graphFor(packageId)
      ? {
          imageSrc: graphFor(packageId),
          imageAlt: `Grafik pendukung limit Paket ${packageId}`,
        }
      : {}),
  }));
}

const topics = splitMaterial(mathData.material);

export const MATEMATIKA_TINGKAT_LANJUT_SUBJECT: HubSubject = {
  subjectId: 'matematika-tingkat-lanjut',
  name: 'Matematika Tingkat Lanjut',
  grade: 'Kelas XII',
  semester: 'Semester Ganjil',
  academicYear: '2026/2027',
  description: 'Limit, turunan fungsi, aplikasi turunan, serta lingkaran dan garis singgung.',
  status: 'available',
  version: 'materi-soal-new-2026-12-01',
  indicatorCount: 35,
  topicCount: topics.length,
  packageIds,
  topics,
  questions: {
    A: buildQuestions('A'),
    B: buildQuestions('B'),
    C: buildQuestions('C'),
    MOTS: buildQuestions('MOTS'),
    HOTS: buildQuestions('HOTS'),
  },
};

