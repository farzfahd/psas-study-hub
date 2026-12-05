import paiA from '../../psas_study_hub_v5/paket/Paket_A/PAI/soal.json';
import paiB from '../../psas_study_hub_v5/paket/Paket_B/PAI/soal.json';
import paiC from '../../psas_study_hub_v5/paket/Paket_C/PAI/soal.json';
import pancasilaA from '../../psas_study_hub_v5/paket/Paket_A/PENDIDIKAN_PANCASILA/soal.json';
import pancasilaB from '../../psas_study_hub_v5/paket/Paket_B/PENDIDIKAN_PANCASILA/soal.json';
import pancasilaC from '../../psas_study_hub_v5/paket/Paket_C/PENDIDIKAN_PANCASILA/soal.json';
import jawaA from '../../psas_study_hub_v5/paket/Paket_A/BAHASA_JAWA/soal.json';
import jawaB from '../../psas_study_hub_v5/paket/Paket_B/BAHASA_JAWA/soal.json';
import jawaC from '../../psas_study_hub_v5/paket/Paket_C/BAHASA_JAWA/soal.json';
import paiTopic01 from '../../psas_materi_per_topik_v6/PAI_dan_Budi_Pekerti/01_QS_Al_Maidah_32_dan_Memelihara_Kehidupan.md?raw';
import paiTopic02 from '../../psas_materi_per_topik_v6/PAI_dan_Budi_Pekerti/02_Syuabul_Iman.md?raw';
import paiTopic03 from '../../psas_materi_per_topik_v6/PAI_dan_Budi_Pekerti/03_Silaturahmi_dan_Adab_Bertetangga.md?raw';
import paiTopic04 from '../../psas_materi_per_topik_v6/PAI_dan_Budi_Pekerti/04_Ketentuan_Pernikahan_Islam.md?raw';
import paiTopic05 from '../../psas_materi_per_topik_v6/PAI_dan_Budi_Pekerti/05_Organisasi_Islam_Indonesia.md?raw';
import pancasilaTopic01 from '../../psas_materi_per_topik_v6/Pendidikan_Pancasila/01_Pancasila_Ideologi_Identitas_dan_Globalisasi.md?raw';
import pancasilaTopic02 from '../../psas_materi_per_topik_v6/Pendidikan_Pancasila/02_Hak_Kewajiban_dan_Perlindungan_Hukum.md?raw';
import pancasilaTopic03 from '../../psas_materi_per_topik_v6/Pendidikan_Pancasila/03_Gotong_Royong.md?raw';
import jawaTopic01 from '../../psas_materi_per_topik_v6/Bahasa_Jawa/01_Unggah_Ungguh_Basa.md?raw';
import jawaTopic02 from '../../psas_materi_per_topik_v6/Bahasa_Jawa/02_Cerkak.md?raw';
import jawaTopic03 from '../../psas_materi_per_topik_v6/Bahasa_Jawa/03_Drama_dan_Pagelaran_Tradisional.md?raw';
import mathTopic01 from '../../psas_materi_per_topik_v6/Matematika_Wajib/01_Geometri_Ruang_Kedudukan_dan_Jarak.md?raw';
import mathTopic02 from '../../psas_materi_per_topik_v6/Matematika_Wajib/02_Kaidah_Pencacahan_Permutasi_dan_Kombinasi.md?raw';
import mathTopic03 from '../../psas_materi_per_topik_v6/Matematika_Wajib/03_Peluang_dan_Kejadian_Majemuk.md?raw';
import paiMots from '../../Hots Mots/MOTS/JSON/PAI_BANK_ADMIN.json';
import pancasilaMots from '../../Hots Mots/MOTS/JSON/PENDIDIKAN_PANCASILA_BANK_ADMIN.json';
import jawaMots from '../../Hots Mots/MOTS/JSON/BAHASA_JAWA_BANK_ADMIN.json';
import paiHots from '../../Hots Mots/HOTS/JSON/PAI_BANK_ADMIN.json';
import pancasilaHots from '../../Hots Mots/HOTS/JSON/PENDIDIKAN_PANCASILA_BANK_ADMIN.json';
import jawaHots from '../../Hots Mots/HOTS/JSON/BAHASA_JAWA_BANK_ADMIN.json';
import { NEW_MATH_BUNDLES } from './newMath';
import { BAHASA_INDONESIA_SUBJECT, type SubjectStimulus } from './bahasaIndonesia';
import { SEJARAH_INDONESIA_SUBJECT } from './sejarahIndonesia';
import { PJOK_SUBJECT } from './pjok';
import { MATEMATIKA_TINGKAT_LANJUT_SUBJECT } from './mathAdvanced';
import { FISIKA_SUBJECT } from './fisika';
import { KIMIA_SUBJECT } from './kimia';
import { SENI_BUDAYA_SUBJECT } from './seniBudaya';
import { BIOLOGI_SUBJECT } from './biologi';
import { PKWU_SUBJECT } from './pkwu';
import type {
  PackageId,
  Question,
  QuestionOption,
  QuestionType,
  OptionId,
  Difficulty,
} from '../lib/types';

type RawQuestion = {
  id: string;
  package: string;
  indicator_id: number;
  topic?: string;
  indicator?: string;
  indicator_text?: string;
  type: string;
  options?: Array<{ id: string; text: string }>;
  statements?: Array<{ label: string; text: string }>;
  answer: string | string[];
  explanation: string;
  option_explanations?: Partial<Record<OptionId, string>>;
  difficulty?: string;
  level?: string;
  cognitive_level?: string;
  source_ids?: string[];
  source?: string;
  question: string;
};

type RawBundle = { questions: RawQuestion[] };

export interface HubSubject {
  subjectId: string;
  name: string;
  grade: string;
  semester: string;
  academicYear: string;
  description: string;
  status: 'available';
  version: string;
  indicatorCount: number;
  /** Jumlah opsi sesuai sumber bank soal; default lima (A–E). */
  optionCount?: 4 | 5;
  topicCount: number;
  packageIds: readonly PackageId[];
  topics: readonly HubTopic[];
  stimuli?: readonly SubjectStimulus[];
  questions: Record<PackageId, Question[]>;
}

export interface HubTopic {
  slug: string;
  title: string;
  summary: string;
  indicatorLabel: string;
  markdown: string;
}

export type HubValidation = { ok: true } | { ok: false; errors: string[] };

function isOptionId(value: string): value is OptionId {
  return ['A', 'B', 'C', 'D', 'E'].includes(value);
}

function normalizeQuestion(subjectId: string, pkg: PackageId, raw: RawQuestion): Question {
  const type: QuestionType = raw.type === 'PGK' ? 'multiple_choice' : 'single_choice';
  const sourceOptions: Array<{ id?: string; label?: string; text: string }> =
    raw.options ?? raw.statements ?? [];
  const options: QuestionOption[] = sourceOptions
    .filter((option) => isOptionId(option.id ?? option.label ?? ''))
    .map((option) => ({ id: (option.id ?? option.label) as OptionId, text: option.text }));
  const answer = Array.isArray(raw.answer)
    ? raw.answer.filter(isOptionId)
    : isOptionId(raw.answer)
      ? raw.answer
      : 'A';
  const difficulty: Difficulty =
    raw.difficulty === 'Mudah'
      ? 'Mudah'
      : raw.difficulty === 'Sulit' || raw.difficulty === 'Tinggi'
        ? 'Sulit'
        : 'Sedang';
  return {
    subjectId,
    id: raw.id,
    package: pkg,
    indicator_id: raw.indicator_id,
    topic: raw.topic ?? raw.indicator ?? raw.indicator_text ?? 'Indikator PSAS',
    type,
    question: raw.question,
    options,
    answer,
    explanation: raw.explanation,
    option_explanations: raw.option_explanations,
    difficulty,
    cognitive_level: raw.cognitive_level ?? raw.level ?? '-',
    source_ids: raw.source_ids ?? [raw.source ?? subjectId],
  };
}

function bundleQuestions(subjectId: string, pkg: PackageId, bundle: RawBundle): Question[] {
  return bundle.questions.map((question) => normalizeQuestion(subjectId, pkg, question));
}

function createSubject(
  metadata: Omit<HubSubject, 'questions'>,
  bundles: Record<PackageId, RawBundle>,
): HubSubject {
  return {
    ...metadata,
    questions: {
      A: bundleQuestions(metadata.subjectId, 'A', bundles.A),
      B: bundleQuestions(metadata.subjectId, 'B', bundles.B),
      C: bundleQuestions(metadata.subjectId, 'C', bundles.C),
      MOTS: bundleQuestions(metadata.subjectId, 'MOTS', bundles.MOTS),
      HOTS: bundleQuestions(metadata.subjectId, 'HOTS', bundles.HOTS),
    },
  };
}

export const HUB_SUBJECTS: readonly HubSubject[] = [
  createSubject(
    {
      subjectId: 'pai-xii',
      name: 'Pendidikan Agama Islam dan Budi Pekerti',
      grade: 'Kelas XII',
      semester: 'Semester Ganjil',
      academicYear: '2026/2027',
      description: 'Materi dan latihan PSAS PAI berdasarkan 40 indikator kisi-kisi.',
      status: 'available',
      version: 'v5',
      indicatorCount: 40,
      topicCount: 5,
      packageIds: ['A', 'B', 'C', 'MOTS', 'HOTS'],
      topics: [
        {
          slug: 'pai-al-maidah-32',
          title: 'Q.S. al-Mā’idah/5:32 dan Memelihara Kehidupan',
          summary:
            'Memahami pesan ayat, perlindungan kehidupan, dan penerapannya dalam kehidupan sehari-hari.',
          indicatorLabel: 'Indikator 1–8',
          markdown: paiTopic01,
        },
        {
          slug: 'pai-syuabul-iman',
          title: 'Syu’abul Iman',
          summary: 'Mengenali cabang-cabang iman, tiga ranah iman, dan karakter orang beriman.',
          indicatorLabel: 'Indikator 9–16',
          markdown: paiTopic02,
        },
        {
          slug: 'pai-silaturahmi-tetangga',
          title: 'Silaturahmi dan Adab Bertetangga',
          summary:
            'Mempelajari hukum silaturahmi, toleransi, hak tetangga, dan adab hidup bermasyarakat.',
          indicatorLabel: 'Indikator 17–24 · Sumber tambahan',
          markdown: paiTopic03,
        },
        {
          slug: 'pai-pernikahan-islam',
          title: 'Ketentuan Pernikahan dalam Islam',
          summary:
            'Membahas pengertian, hukum, tujuan, rukun, hak-kewajiban, talak, iddah, dan rujuk.',
          indicatorLabel: 'Indikator 25–32',
          markdown: paiTopic04,
        },
        {
          slug: 'pai-organisasi-islam',
          title: 'Peran Organisasi Islam di Indonesia',
          summary: 'Mengenal sejarah, tokoh, peran, dan keteladanan organisasi Islam di Indonesia.',
          indicatorLabel: 'Indikator 33–40',
          markdown: paiTopic05,
        },
      ],
    },
    { A: paiA, B: paiB, C: paiC, MOTS: paiMots, HOTS: paiHots },
  ),
  createSubject(
    {
      subjectId: 'pendidikan-pancasila',
      name: 'Pendidikan Pancasila',
      grade: 'Kelas XII',
      semester: 'Semester Ganjil',
      academicYear: '2026/2027',
      description: 'Pancasila, hak dan kewajiban warga negara, serta gotong royong.',
      status: 'available',
      version: 'v5',
      indicatorCount: 40,
      topicCount: 3,
      packageIds: ['A', 'B', 'C', 'MOTS', 'HOTS'],
      topics: [
        {
          slug: 'pancasila-ideologi-identitas',
          title: 'Pancasila sebagai Ideologi dan Identitas Nasional',
          summary:
            'Mengkaji Pancasila, identitas nasional, ideologi terbuka, dan tantangan kehidupan global.',
          indicatorLabel: 'Indikator 1–16',
          markdown: pancasilaTopic01,
        },
        {
          slug: 'pancasila-hak-kewajiban',
          title: 'Hak, Kewajiban, dan Perlindungan Hukum',
          summary: 'Memahami keseimbangan hak dan kewajiban warga negara serta perlindungan hukum.',
          indicatorLabel: 'Indikator 17–30',
          markdown: pancasilaTopic02,
        },
        {
          slug: 'pancasila-gotong-royong',
          title: 'Gotong Royong dalam Kehidupan Sehari-hari',
          summary:
            'Menerapkan nilai gotong royong untuk menyelesaikan persoalan bersama secara adil.',
          indicatorLabel: 'Indikator 31–40',
          markdown: pancasilaTopic03,
        },
      ],
    },
    {
      A: pancasilaA,
      B: pancasilaB,
      C: pancasilaC,
      MOTS: pancasilaMots,
      HOTS: pancasilaHots,
    },
  ),
  createSubject(
    {
      subjectId: 'bahasa-jawa',
      name: 'Bahasa Jawa',
      grade: 'Kelas XII',
      semester: 'Semester Ganjil',
      academicYear: '2026/2027',
      description: 'Unggah-ungguh basa, cerkak, serta drama dan pagelaran tradisional Jawa.',
      status: 'available',
      version: 'v5',
      indicatorCount: 40,
      topicCount: 3,
      packageIds: ['A', 'B', 'C', 'MOTS', 'HOTS'],
      topics: [
        {
          slug: 'jawa-unggah-ungguh',
          title: 'Unggah-ungguh Basa lan Undha-usuk',
          summary:
            'Mempelajari tingkat tutur, pilihan kata, dan penerapan unggah-ungguh dalam komunikasi.',
          indicatorLabel: 'Indikator 1–10 dan 37–40',
          markdown: jawaTopic01,
        },
        {
          slug: 'jawa-cerkak',
          title: 'Cerkak: Unsur, Alur, Makna, dan Persiapan Nulis',
          summary: 'Mengenali unsur cerkak, alur, makna, serta langkah menyusun tulisan Jawa.',
          indicatorLabel: 'Indikator 11–20 dan 31–36',
          markdown: jawaTopic02,
        },
        {
          slug: 'jawa-drama-pagelaran',
          title: 'Drama lan Pagelaran Tradisional Jawa',
          summary: 'Memahami unsur drama, pementasan, dan ragam pagelaran tradisional Jawa.',
          indicatorLabel: 'Indikator 21–30',
          markdown: jawaTopic03,
        },
      ],
    },
    { A: jawaA, B: jawaB, C: jawaC, MOTS: jawaMots, HOTS: jawaHots },
  ),
  createSubject(
    {
      subjectId: 'matematika-wajib',
      name: 'Matematika Wajib',
      grade: 'Kelas XII',
      semester: 'Semester Ganjil',
      academicYear: '2026/2027',
      description: 'Geometri ruang, pencacahan, permutasi, kombinasi, dan peluang.',
      status: 'available',
      version: 'v5',
      indicatorCount: 35,
      topicCount: 3,
      packageIds: ['A', 'B', 'C', 'MOTS', 'HOTS'],
      topics: [
        {
          slug: 'matematika-geometri-ruang',
          title: 'Kedudukan Unsur dan Jarak dalam Ruang',
          summary:
            'Mempelajari kedudukan titik, garis, bidang, jarak, dan sudut pada bangun ruang.',
          indicatorLabel: 'Indikator 1–11 dan 26–29',
          markdown: mathTopic01,
        },
        {
          slug: 'matematika-pencacahan',
          title: 'Kaidah Pencacahan, Permutasi, dan Kombinasi',
          summary:
            'Menggunakan aturan hitung, faktorial, permutasi, dan kombinasi untuk menyelesaikan masalah.',
          indicatorLabel: 'Indikator 12–17 dan 30–32',
          markdown: mathTopic02,
        },
        {
          slug: 'matematika-peluang',
          title: 'Peluang dan Kejadian Majemuk',
          summary:
            'Menganalisis ruang sampel, peluang, kejadian majemuk, pengembalian, dan peluang tim.',
          indicatorLabel: 'Indikator 18–25 dan 33–35',
          markdown: mathTopic03,
        },
      ],
    },
    NEW_MATH_BUNDLES,
  ),
  BAHASA_INDONESIA_SUBJECT,
  SEJARAH_INDONESIA_SUBJECT,
  PJOK_SUBJECT,
  MATEMATIKA_TINGKAT_LANJUT_SUBJECT,
  FISIKA_SUBJECT,
  KIMIA_SUBJECT,
  SENI_BUDAYA_SUBJECT,
  BIOLOGI_SUBJECT,
  PKWU_SUBJECT,
];

/** Validasi defensif untuk seluruh paket v5 sebelum data dipakai oleh UI. */
export function validateHubSubjects(subjects: readonly HubSubject[] = HUB_SUBJECTS): HubValidation {
  const errors: string[] = [];
  const subjectIds = new Set<string>();
  for (const subject of subjects) {
    if (subjectIds.has(subject.subjectId))
      errors.push(`ID mata pelajaran duplikat: ${subject.subjectId}.`);
    subjectIds.add(subject.subjectId);
    for (const pkg of subject.packageIds) {
      const questions = subject.questions[pkg] ?? [];
      if (questions.length !== subject.indicatorCount) {
        errors.push(
          `${subject.name} Paket ${pkg}: harus ${subject.indicatorCount} soal, ditemukan ${questions.length}.`,
        );
      }
      const ids = new Set<string>();
      const indicators = new Map<number, number>();
      for (const question of questions) {
        if (ids.has(question.id))
          errors.push(`${subject.name} Paket ${pkg}: ID soal duplikat ${question.id}.`);
        ids.add(question.id);
        indicators.set(question.indicator_id, (indicators.get(question.indicator_id) ?? 0) + 1);
        const optionIds = question.options.map((option) => option.id);
        const expectedOptionCount = subject.optionCount ?? 5;
        if (
          optionIds.length !== expectedOptionCount ||
          new Set(optionIds).size !== expectedOptionCount
        ) {
          errors.push(
            `${subject.name} Paket ${pkg}, soal ${question.id}: opsi harus ${
              expectedOptionCount === 5 ? 'A–E' : 'A–D'
            } dan unik.`,
          );
        }
        const answers = Array.isArray(question.answer) ? question.answer : [question.answer];
        if (answers.length === 0 || answers.some((answer) => !optionIds.includes(answer))) {
          errors.push(
            `${subject.name} Paket ${pkg}, soal ${question.id}: jawaban tidak cocok dengan opsi.`,
          );
        }
        if (!question.explanation.trim())
          errors.push(`${subject.name} Paket ${pkg}, soal ${question.id}: pembahasan kosong.`);
        if (question.source_ids.length === 0)
          errors.push(`${subject.name} Paket ${pkg}, soal ${question.id}: sumber kosong.`);
      }
      const missing = Array.from(
        { length: subject.indicatorCount },
        (_, index) => index + 1,
      ).filter((indicator) => indicators.get(indicator) !== 1);
      if (missing.length > 0) {
        errors.push(
          `${subject.name} Paket ${pkg}: indikator tidak hadir tepat sekali — ${missing.join(', ')}.`,
        );
      }
    }
  }
  return errors.length > 0 ? { ok: false, errors } : { ok: true };
}

export const hubValidation: HubValidation = validateHubSubjects();

export function getHubSubject(subjectId: string): HubSubject | undefined {
  return HUB_SUBJECTS.find((subject) => subject.subjectId === subjectId);
}

export function getHubQuestions(subjectId: string, pkg: PackageId): Question[] {
  return getHubSubject(subjectId)?.questions[pkg] ?? [];
}

