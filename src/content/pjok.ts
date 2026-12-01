import pjokData from './pjokData.json';
import type { HubSubject, HubTopic } from './studyHub';
import type { Difficulty, OptionId, PackageId, Question } from '../lib/types';

const packageIds: PackageId[] = ['A', 'B', 'C', 'MOTS', 'HOTS'];
const optionIds: OptionId[] = ['A', 'B', 'C', 'D', 'E'];

function normalizeDifficulty(value: string): Difficulty {
  return value === 'Sulit' ? 'Sulit' : value === 'Mudah' ? 'Mudah' : 'Sedang';
}

function buildQuestions(packageId: PackageId): Question[] {
  const pack = pjokData.packages.find((item) => item.id === packageId);
  return (pack?.questions ?? []).map((raw) => ({
    subjectId: 'pjok',
    id: raw.id,
    package: packageId,
    indicator_id: raw.indicator_id,
    topic: raw.topic,
    type: 'single_choice',
    question: raw.question,
    options: raw.options.map((option) => ({ id: option.id as OptionId, text: option.text })),
    answer: raw.answer as OptionId,
    explanation: raw.explanation,
    option_explanations: Object.fromEntries(
      optionIds.map((optionId) => [optionId, raw.option_explanations[optionId]]),
    ) as Partial<Record<OptionId, string>>,
    difficulty: normalizeDifficulty(raw.difficulty),
    cognitive_level: raw.cognitive_level,
    source_ids: raw.source_ids,
  }));
}

const topics: HubTopic[] = pjokData.materials.map((material, index) => ({
  slug: material.slug,
  title: material.title,
  summary: `Materi PJOK XII tentang ${material.title.toLowerCase()} berdasarkan modul revisi 1 Desember 2026.`,
  indicatorLabel: `Materi ${index + 1} dari 4`,
  markdown: material.markdown,
}));

export const PJOK_SUBJECT: HubSubject = {
  subjectId: 'pjok',
  name: 'PJOK',
  grade: 'Kelas XII',
  semester: 'Semester Ganjil',
  academicYear: '2026/2027',
  description: 'Kebugaran jasmani, bola voli, renang, dan bola basket.',
  status: 'available',
  version: 'modul-revisi-1-desember-2026',
  indicatorCount: 40,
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
