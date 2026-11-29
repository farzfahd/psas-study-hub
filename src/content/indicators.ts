/** Indikator soal PSAS yang ditranskripsikan dari kisi-kisi PDF pengguna. */
import type { HubSubject } from './studyHub';

export interface ExamIndicator {
  number: number;
  competency: string;
  indicator: string;
  cognitiveLevel?: string;
}

export const PAI_EXAM_INDICATORS: readonly ExamIndicator[] = [
  {
    number: 1,
    competency: 'Kandungan Q.S. Al-Ma’idah: 32',
    indicator:
      'Disajikan pernyataan yang berkaitan dengan Q.S. al-Maidah: 32, murid dapat mengidentifikasi pesan utama ayat tentang pentingnya menjaga kehidupan dengan benar.',
  },
  {
    number: 2,
    competency: 'Makna memelihara kehidupan',
    indicator:
      'Disajikan pernyataan, murid dapat menentukan perilaku yang mencerminkan penghargaan terhadap kehidupan manusia dengan benar.',
  },
  {
    number: 3,
    competency: 'Larangan membunuh',
    indicator:
      'Disajikan pernyataan, murid dapat mengidentifikasi tindakan yang bertentangan pada kandungan ayat Q.S. al-Maidah: 32 dengan tepat.',
  },
  {
    number: 4,
    competency: 'Nilai kemanusiaan',
    indicator:
      'Disajikan beberapa pernyataan, murid dapat menganalisis sikap yang sesuai prinsip menghargai kehidupan manusia dengan benar.',
  },
  {
    number: 5,
    competency: 'Penerapan di lingkungan sekolah',
    indicator:
      'Disajikan pernyataan, murid dapat memilih tindakan yang mencerminkan kepedulian terhadap keselamatan orang lain dengan benar.',
  },
  {
    number: 6,
    competency: 'Penyelesaian konflik sesuai Q.S. al-Maidah: 32',
    indicator:
      'Disajikan pernyataan, murid dapat menganalisis cara menyelesaikan konflik tanpa mengancam kehidupan berdasarkan Q.S. al-Maidah: 32 dengan benar.',
  },
  {
    number: 7,
    competency: 'Hikmah Q.S. al-Ma’idah: 32',
    indicator:
      'Disajikan pernyataan, murid dapat menentukan hikmah memahami pentingnya memelihara kehidupan dengan benar.',
  },
  {
    number: 8,
    competency: 'Implementasi nilai ayat Q.S. al-Maidah: 32',
    indicator:
      'Disajikan suatu ilustrasi, murid dapat menganalisis perilaku yang paling sesuai kandungan ayat dengan benar.',
  },
  {
    number: 9,
    competency: 'Pengertian Syu’abul Iman',
    indicator:
      'Disajikan pernyataan, murid mampu menjelaskan pengertian Syu’abul Iman dengan benar.',
  },
  {
    number: 10,
    competency: 'Cabang iman',
    indicator:
      'Disajikan pernyataan, murid mampu mengidentifikasi contoh cabang iman dengan benar.',
  },
  {
    number: 11,
    competency: 'Rukun iman dan Syu’abul Iman',
    indicator:
      'Disajikan pernyataan, murid mampu menjelaskan hubungan rukun iman dan cabang iman dengan benar.',
  },
  {
    number: 12,
    competency: 'Karakteristik orang beriman',
    indicator:
      'Disajikan pernyataan, murid mampu mengidentifikasi ciri-ciri orang yang memiliki keimanan kuat dengan benar.',
  },
  {
    number: 13,
    competency: 'Penerapan iman dalam kehidupan',
    indicator:
      'Disajikan pernyataan, murid mampu menentukan perilaku yang mencerminkan keimanan dengan benar.',
  },
  {
    number: 14,
    competency: 'Rasa malu dan tanggung jawab',
    indicator:
      'Disajikan pernyataan, murid mampu menjelaskan hubungan rasa malu dan keimanan dengan benar.',
  },
  {
    number: 15,
    competency: 'Manfaat Syu’abul Iman',
    indicator:
      'Disajikan pernyataan, murid mampu menjelaskan hikmah mengamalkan cabang-cabang iman dengan benar.',
  },
  {
    number: 16,
    competency: 'Analisis perilaku beriman',
    indicator:
      'Disajikan pernyataan, murid mampu menganalisis contoh penerapan Syu’abul Iman dalam kehidupan sehari-hari dengan benar.',
  },
  {
    number: 17,
    competency: 'Hukum silaturahmi',
    indicator:
      'Disajikan pernyataan, murid mampu mengidentifikasi hukum menjalin silaturahmi dengan benar.',
  },
  {
    number: 18,
    competency: 'Toleransi bertetangga',
    indicator:
      'Disajikan pernyataan, murid mampu menerapkan sikap menghormati tetangga yang berbeda agama dengan benar.',
  },
  {
    number: 19,
    competency: 'Larangan menyakiti tetangga',
    indicator:
      'Disajikan pernyataan, murid mampu mengidentifikasi perbuatan yang menyakiti tetangga dengan benar.',
  },
  {
    number: 20,
    competency: 'Penerapan adab bermasyarakat',
    indicator:
      'Disajikan beberapa pernyataan, murid mampu menganalisis perilaku yang mencerminkan adab bermasyarakat dengan benar.',
  },
  {
    number: 21,
    competency: 'Menjaga hak tetangga',
    indicator:
      'Disajikan beberapa pernyataan, murid dapat menentukan contoh perilaku menghormati tetangga dengan benar.',
  },
  {
    number: 22,
    competency: 'Pengertian tetangga',
    indicator: 'Disajikan pernyataan, murid mampu menjelaskan pengertian tetangga dengan benar.',
  },
  {
    number: 23,
    competency: 'Tolong-menolong',
    indicator:
      'Disajikan pernyataan, murid mampu menentukan sikap ketika tetangga mengalami kesulitan dengan benar.',
  },
  {
    number: 24,
    competency: 'Manfaat silaturahmi',
    indicator:
      'Disajikan pernyataan, murid mampu menjelaskan manfaat silaturahmi dalam masyarakat dengan benar.',
  },
  {
    number: 25,
    competency: 'Pengertian pernikahan',
    indicator:
      'Disajikan pernyataan, murid mampu menjelaskan pengertian pernikahan menurut Islam dengan benar.',
  },
  {
    number: 26,
    competency: 'Hukum pernikahan',
    indicator:
      'Disajikan pernyataan, murid mampu mengidentifikasi hukum menikah berdasarkan kondisi seseorang dengan benar.',
  },
  {
    number: 27,
    competency: 'Tujuan pernikahan',
    indicator:
      'Disajikan tujuan pernikahan sesuai kandungan Q.S. ar-Rum:21, murid mampu menjelaskan tujuan pernikahan dalam Islam dengan benar.',
  },
  {
    number: 28,
    competency: 'Rukun nikah',
    indicator: 'Disajikan pernyataan, murid mampu menyebutkan rukun-rukun pernikahan dengan benar.',
  },
  {
    number: 29,
    competency: 'Hak dan kewajiban suami istri',
    indicator:
      'Disajikan pernyataan, murid mampu menentukan hak dan kewajiban dalam rumah tangga dengan benar.',
  },
  {
    number: 30,
    competency: 'Pernikahan dalam kehidupan',
    indicator:
      'Disajikan pernyataan, murid mampu menerapkan prinsip pernikahan berdasarkan ajaran Islam dengan benar.',
  },
  {
    number: 31,
    competency: 'Perceraian dalam Islam',
    indicator:
      'Disajikan pernyataan, murid mampu memahami ketentuan talak dan perceraian dengan benar.',
  },
  {
    number: 32,
    competency: 'Analisis permasalahan rumah tangga',
    indicator:
      'Disajikan pernyataan, murid mampu menganalisis penerapan nilai-nilai Islam dalam keluarga dengan benar.',
  },
  {
    number: 33,
    competency: 'Latar belakang organisasi Islam',
    indicator:
      'Disajikan pernyataan, murid mampu menjelaskan alasan munculnya organisasi Islam di Indonesia dengan benar.',
  },
  {
    number: 34,
    competency: 'Sarekat Islam',
    indicator: 'Disajikan pernyataan, murid mampu menjelaskan pendiri Sarekat Islam dengan benar.',
  },
  {
    number: 35,
    competency: 'Muhammadiyah',
    indicator:
      'Disajikan pernyataan, murid mampu mengidentifikasi peran Muhammadiyah dalam bidang Pendidikan khususnya sebelum kemerdekaan dengan benar.',
  },
  {
    number: 36,
    competency: 'Nahdlatul Ulama',
    indicator: 'Disajikan pernyataan, murid mampu mengidentifikasi tahun berdiri NU dengan benar.',
  },
  {
    number: 37,
    competency: 'Persatuan Islam (Persis)',
    indicator: 'Disajikan pernyataan, murid mampu menjelaskan tokoh pendiri Persis dengan benar.',
  },
  {
    number: 38,
    competency: 'Tokoh organisasi Islam',
    indicator:
      'Disajikan pernyataan, murid mampu mengidentifikasi tokoh organisasi Islam dan jasa perjuangannya dengan benar.',
  },
  {
    number: 39,
    competency: 'Persatuan umat Islam',
    indicator:
      'Disajikan pernyataan, murid mampu menganalisis pentingnya persatuan dalam perjuangan kemerdekaan dengan benar.',
  },
  {
    number: 40,
    competency: 'Keteladanan tokoh Islam',
    indicator:
      'Disajikan pernyataan, murid mampu menganalisis nilai perjuangan organisasi Islam yang dapat diteladani dengan benar.',
  },
];

/**
 * Indikator mapel selain PAI diambil dari label indikator Paket A.
 * Ketiga paket memakai indikator yang sama; hanya redaksi soalnya yang berbeda.
 * Data ini mengikuti kisi-kisi mapel yang dipasangkan dengan bank soal proyek.
 */
export function getExamIndicators(subject: HubSubject): readonly ExamIndicator[] {
  if (subject.subjectId === 'pai-xii') return PAI_EXAM_INDICATORS;
  return [...subject.questions.A]
    .sort((a, b) => a.indicator_id - b.indicator_id)
    .map((question) => ({
      number: question.indicator_id,
      competency: question.topic,
      indicator: question.topic,
      cognitiveLevel: question.cognitive_level,
    }));
}
