import mathAQuestions from '../../New Math/PSAS_Matematika_3_Paket/MATEMATIKA_WAJIB_PAKET_A_SOAL.md?raw';
import mathAKey from '../../New Math/PSAS_Matematika_3_Paket/MATEMATIKA_WAJIB_PAKET_A_KUNCI_PEMBAHASAN.md?raw';
import mathBQuestions from '../../New Math/PSAS_Matematika_3_Paket/MATEMATIKA_WAJIB_PAKET_B_SOAL.md?raw';
import mathBKey from '../../New Math/PSAS_Matematika_3_Paket/MATEMATIKA_WAJIB_PAKET_B_KUNCI_PEMBAHASAN.md?raw';
import mathCQuestions from '../../New Math/PSAS_Matematika_3_Paket/MATEMATIKA_WAJIB_PAKET_C_SOAL.md?raw';
import mathCKey from '../../New Math/PSAS_Matematika_3_Paket/MATEMATIKA_WAJIB_PAKET_C_KUNCI_PEMBAHASAN.md?raw';
import mathMotsQuestions from '../../New Math/Matematika_Wajib/MATEMATIKA_MOTS_SOAL.md?raw';
import mathMotsKey from '../../New Math/Matematika_Wajib/MATEMATIKA_MOTS_KUNCI_PEMBAHASAN.md?raw';
import mathHotsQuestions from '../../New Math/Matematika_Wajib/MATEMATIKA_HOTS_SOAL.md?raw';
import mathHotsKey from '../../New Math/Matematika_Wajib/MATEMATIKA_HOTS_KUNCI_PEMBAHASAN.md?raw';

export type NewMathPackage = 'A' | 'B' | 'C' | 'MOTS' | 'HOTS';

export type NewMathRawQuestion = {
  id: string;
  package: NewMathPackage;
  indicator_id: number;
  topic: string;
  type: 'PG' | 'PGK';
  options: Array<{ id: string; text: string }>;
  answer: string | string[];
  explanation: string;
  source_ids: string[];
  question: string;
};

export type NewMathBundle = { questions: NewMathRawQuestion[] };

function splitNumberedBlocks(source: string): Map<number, string> {
  const blocks = new Map<number, string>();
  const matches = Array.from(source.matchAll(/^## Nomor\s+(\d+).*$/gm));
  matches.forEach((match, index) => {
    const start = (match.index ?? 0) + match[0].length;
    const nextMatch = matches[index + 1];
    const end = nextMatch ? (nextMatch.index ?? source.length) : source.length;
    blocks.set(Number(match[1] ?? 0), source.slice(start, end));
  });
  return blocks;
}

function readOptions(block: string): Array<{ id: string; text: string }> {
  return Array.from(block.matchAll(/^- \*\*([A-E])\.\*\*\s+(.+)$/gm)).map((match) => ({
    id: match[1] ?? '',
    text: (match[2] ?? '').trim(),
  }));
}

function readQuestion(block: string): string {
  const typeEnd = block.search(/\*\*Bentuk:\*\*\s*(?:PGK?|PG)\s*$/m);
  const afterType = typeEnd >= 0 ? block.slice(typeEnd).replace(/^.*\r?\n/, '') : block;
  const firstOption = afterType.search(/^- \*\*[A-E]\.\*\*/m);
  const question = firstOption >= 0 ? afterType.slice(0, firstOption) : afterType;
  return question
    .replace(/\r?\nPilih semua pernyataan yang benar\.\s*$/g, '')
    .replace(/\r?\n+$/, '')
    .trim();
}

function readExplanation(block: string): string {
  return block
    .replace(/^\s*\*\*Indikator:\*\*.*$/gm, '')
    .replace(/^\s*\*\*Kunci:\*\*.*$/gm, '')
    .replace(/^\s*\*\*Pembahasan konsep dan perhitungan\.\*\*\s*/m, '')
    .replace(/^\s*\*\*Analisis setiap opsi\.\*\*\s*/m, '')
    .replace(/\r?\nPilih semua pernyataan yang benar\.\s*$/g, '')
    .trim();
}

function parseBundle(
  packageId: NewMathPackage,
  questionSource: string,
  keySource: string,
): NewMathBundle {
  const questionBlocks = splitNumberedBlocks(questionSource);
  const keyBlocks = splitNumberedBlocks(keySource);
  const questions = Array.from(questionBlocks.entries()).map(([number, block]) => {
    const indicator = block.match(/\*\*Indikator:\*\*\s*(.+)/)?.[1]?.trim() ?? '';
    const type = block.match(/\*\*Bentuk:\*\*\s*(PGK?|PG)\s*$/m)?.[1] as 'PG' | 'PGK';
    const options = readOptions(block);
    const keyBlock = keyBlocks.get(number) ?? '';
    const keyText = keyBlock.match(/\*\*Kunci:\*\*\s*([A-E](?:,\s*[A-E])*)/)?.[1] ?? '';
    const answer = keyText.includes(',')
      ? keyText.split(',').map((value) => value.trim())
      : keyText.trim();
    return {
      id: `MAT-${packageId}-${String(number).padStart(2, '0')}`,
      package: packageId,
      indicator_id: number,
      topic: indicator,
      type,
      options,
      answer,
      explanation: readExplanation(keyBlock),
      source_ids: ['MATH_NEW_2026'],
      question: readQuestion(block),
    };
  });
  return { questions };
}

export const NEW_MATH_BUNDLES: Record<NewMathPackage, NewMathBundle> = {
  A: parseBundle('A', mathAQuestions, mathAKey),
  B: parseBundle('B', mathBQuestions, mathBKey),
  C: parseBundle('C', mathCQuestions, mathCKey),
  MOTS: parseBundle('MOTS', mathMotsQuestions, mathMotsKey),
  HOTS: parseBundle('HOTS', mathHotsQuestions, mathHotsKey),
};

