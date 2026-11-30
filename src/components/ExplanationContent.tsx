import type { ReactElement } from 'react';
import { RichText } from './RichText';

type ExplanationBlock =
  { type: 'paragraph'; text: string } | { type: 'option'; id: string; text: string };

function parseExplanation(text: string): ExplanationBlock[] {
  const blocks: ExplanationBlock[] = [];
  const lines = text
    .replace(/\r/g, '')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

  for (const line of lines) {
    const withoutHeading = line
      .replace(/^#{1,6}\s+/, '')
      .replace(
        /^\*\*(Pembahasan(?: konsep dan perhitungan| inti)|Analisis (?:setiap opsi|saben opsi|setiap pernyataan|saben pernyataan))\.\*\*\s*/i,
        '',
      )
      .trim();
    if (!withoutHeading) continue;

    const option = withoutHeading.match(/^[-*]\s+\*\*([A-E])\.\s*(.*?)\*\*\s*(?:[—–-]\s*)?(.*)$/);
    if (option) {
      const [, id, optionText, reason] = option;
      blocks.push({
        type: 'option',
        id: id ?? '',
        text: [optionText, reason].filter(Boolean).join(' — '),
      });
      continue;
    }

    blocks.push({
      type: 'paragraph',
      text: withoutHeading.replace(/^[-*]\s+/, '').trim(),
    });
  }
  return blocks;
}

export function ExplanationContent({ text }: { text: string }): ReactElement {
  const blocks = parseExplanation(text);
  return (
    <div className="space-y-3">
      {blocks.map((block, index) =>
        block.type === 'option' ? (
          <div
            key={`${block.id}-${index}`}
            className="rounded-xl border border-line bg-surface p-3"
          >
            <div className="flex items-start gap-3">
              <span className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-lg bg-soft-violet px-2 text-xs font-bold text-primary">
                {block.id}
              </span>
              <p className="text-sm leading-relaxed text-ink">
                <RichText text={block.text} />
              </p>
            </div>
          </div>
        ) : (
          <p key={`${block.text}-${index}`} className="text-sm leading-relaxed text-ink">
            <RichText text={block.text} />
          </p>
        ),
      )}
    </div>
  );
}

