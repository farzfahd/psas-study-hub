import bindoAudit from '../../PSAS_BINDO_5_PAKET_UNIK/audit.json';
import bjHabibie from '../../PSAS_BINDO_5_PAKET_UNIK/Infografik/Infografik_BJ_Habibie.svg?url';
import chairilAnwar from '../../PSAS_BINDO_5_PAKET_UNIK/Infografik/Infografik_Chairil_Anwar.svg?url';
import hbJassin from '../../PSAS_BINDO_5_PAKET_UNIK/Infografik/Infografik_HB_Jassin.svg?url';
import kartini from '../../PSAS_BINDO_5_PAKET_UNIK/Infografik/Infografik_Kartini.svg?url';
import kiHadjar from '../../PSAS_BINDO_5_PAKET_UNIK/Infografik/Infografik_Ki_Hadjar.svg?url';
import type { HubSubject, HubTopic } from './studyHub';
import type { PackageId, Question } from '../lib/types';

type BindoChoice = { letter: string; text: string; correct: boolean; why: string };
type BindoItem = {
  number: number;
  topic: string;
  stem: string;
  stimulus_id: string | null;
  choices: BindoChoice[];
  key: string;
  core: string;
};
type BindoPassage = { paragraphs_text: string[]; questions: number };
type BindoPack = {
  name: string;
  infographic: string;
  passages: Record<string, BindoPassage>;
  items: BindoItem[];
};
type BindoAudit = { packs: BindoPack[] };

export type SubjectStimulus = {
  id: string;
  packageId: PackageId;
  title: string;
  kind: 'infographic' | 'text';
  paragraphs: string[];
  imageSrc?: string;
  questionNumbers: number[];
};

const audit = bindoAudit as BindoAudit;
const packageIds: PackageId[] = ['A', 'B', 'C', 'MOTS', 'HOTS'];
const infographicImages: Record<string, string> = {
  'Infografik_BJ_Habibie.png': bjHabibie,
  'Infografik_Chairil_Anwar.png': chairilAnwar,
  'Infografik_HB_Jassin.png': hbJassin,
  'Infografik_Kartini.png': kartini,
  'Infografik_Ki_Hadjar.png': kiHadjar,
};

function packageLabel(packageId: PackageId): string {
  return packageId === 'MOTS'
    ? 'Paket 4 · MOTS'
    : packageId === 'HOTS'
      ? 'Paket 5 · HOTS'
      : `Paket ${packageId}`;
}

function buildStimuli(pack: BindoPack, packageId: PackageId): SubjectStimulus[] {
  const infographicNumbers = pack.items
    .filter((item) => item.stimulus_id === 'infographic')
    .map((item) => item.number);
  const stimuli: SubjectStimulus[] = [
    {
      id: `bindo-${packageId}-infographic`,
      packageId,
      title: 'Infografik tokoh',
      kind: 'infographic',
      paragraphs: ['Gunakan infografik ini sebagai bahan baca untuk soal-soal yang terkait.'],
      imageSrc: infographicImages[pack.infographic],
      questionNumbers: infographicNumbers,
    },
  ];
  Object.entries(pack.passages).forEach(([key, passage]) => {
    const questionNumbers = pack.items
      .filter((item) => item.stimulus_id === `text_${key}`)
      .map((item) => item.number);
    stimuli.push({
      id: `bindo-${packageId}-${key}`,
      packageId,
      title: key.replace(/_/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase()),
      kind: 'text',
      paragraphs: passage.paragraphs_text,
      questionNumbers,
    });
  });
  return stimuli;
}

function buildQuestions(pack: BindoPack, packageId: PackageId): Question[] {
  return pack.items.map((item) => ({
    subjectId: 'bahasa-indonesia',
    id: `BINDO-${packageId}-${String(item.number).padStart(2, '0')}`,
    package: packageId,
    indicator_id: item.number,
    topic: item.topic,
    type: 'single_choice',
    question: item.stem,
    options: item.choices.map((choice) => ({
      id: choice.letter as 'A' | 'B' | 'C' | 'D' | 'E',
      text: choice.text,
    })),
    answer: item.key as 'A' | 'B' | 'C' | 'D' | 'E',
    explanation: item.core,
    option_explanations: Object.fromEntries(
      item.choices.map((choice) => [choice.letter, choice.why]),
    ) as Partial<Record<'A' | 'B' | 'C' | 'D' | 'E', string>>,
    difficulty: packageId === 'HOTS' ? 'Sulit' : 'Sedang',
    cognitive_level: packageId === 'HOTS' ? 'C5' : packageId === 'MOTS' ? 'C3' : 'C2–C4',
    source_ids: ['BINDO_STIMULUS_2026'],
  }));
}

const bindoPacks = audit.packs.slice(0, packageIds.length);
const bindoStimuli = bindoPacks.flatMap((pack, index) => buildStimuli(pack, packageIds[index]!));
const bindoQuestions = Object.fromEntries(
  bindoPacks.map((pack, index) => [packageIds[index], buildQuestions(pack, packageIds[index]!)]),
) as Record<PackageId, Question[]>;

const bindoTopics: HubTopic[] = [
  {
    slug: 'bindo-stimulus-infografik',
    title: 'Stimulus infografik dan teks',
    summary: 'Bahan baca terpisah yang digunakan bersama beberapa soal pada setiap paket.',
    indicatorLabel: '5 infografik dan 35 teks stimulus',
    markdown:
      '# Stimulus Bahasa Indonesia\n\nBuka bagian stimulus pada halaman mapel untuk membaca infografik dan teks yang menjadi bahan bersama beberapa soal.',
  },
];

export const BAHASA_INDONESIA_SUBJECT: HubSubject & { stimuli: SubjectStimulus[] } = {
  subjectId: 'bahasa-indonesia',
  name: 'Bahasa Indonesia',
  grade: 'Kelas XII',
  semester: 'Semester Ganjil',
  academicYear: '2026/2027',
  description: 'Pemahaman, penyuntingan, audit bukti, dan evaluasi teks berbasis stimulus.',
  status: 'available',
  version: 'stimulus-v1',
  indicatorCount: 40,
  topicCount: 1,
  packageIds,
  topics: bindoTopics,
  questions: bindoQuestions,
  stimuli: bindoStimuli,
};

export function getBahasaIndonesiaPackageLabel(packageId: PackageId): string {
  return packageLabel(packageId);
}
