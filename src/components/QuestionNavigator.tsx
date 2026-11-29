import type { ReactElement } from 'react';
import type { Attempt, Question } from '../lib/types';
import { isAnswered, isMarked } from '../lib/attempt';
import { IconBookmark } from './Icons';

interface QuestionNavigatorProps {
  questions: Question[];
  attempt: Attempt;
  currentIndex: number;
  onJump: (index: number) => void;
  /** Jumlah kolom grid mengikuti konteks (drawer mobile vs sidebar desktop). */
  className?: string;
}

/**
 * Navigasi nomor soal dengan status: belum dijawab, sudah dijawab, ditandai.
 * Status selalu disampaikan lewat ikon + aria-label, bukan warna saja.
 */
export function QuestionNavigator({
  questions,
  attempt,
  currentIndex,
  onJump,
  className = '',
}: QuestionNavigatorProps): ReactElement {
  return (
    <div className={className}>
      <ul className="grid grid-cols-8 gap-1.5 lg:grid-cols-6" role="list">
        {questions.map((q, index) => {
          const answered = isAnswered(attempt, q.id);
          const marked = isMarked(attempt, q.id);
          const current = index === currentIndex;

          const stateLabel = [
            `Soal ${index + 1}`,
            answered ? 'sudah dijawab' : 'belum dijawab',
            marked ? 'ditandai' : null,
            current ? 'sedang ditampilkan' : null,
          ]
            .filter(Boolean)
            .join(', ');

          const base =
            'relative flex h-11 items-center justify-center rounded-lg border text-sm font-semibold transition-colors';
          const state = answered
            ? 'border-primary bg-soft-violet text-primary-hover'
            : 'border-line bg-surface text-ink hover:border-primary hover:text-primary-hover';
          const currentRing = current ? 'ring-2 ring-primary ring-offset-1' : '';
          const markedRing = marked && !current ? 'ring-2 ring-warning ring-offset-1' : '';

          return (
            <li key={q.id}>
              <button
                type="button"
                onClick={() => onJump(index)}
                aria-label={stateLabel}
                aria-current={current ? 'true' : undefined}
                className={`${base} ${state} ${currentRing} ${markedRing} w-full`}
              >
                {index + 1}
                {marked && (
                  <IconBookmark
                    aria-hidden
                    className="absolute -right-1 -top-1 rounded-full bg-warning p-[1px] text-white"
                    width={14}
                    height={14}
                  />
                )}
              </button>
            </li>
          );
        })}
      </ul>

      <NavigatorLegend />
    </div>
  );
}

/** Legenda status — teks eksplisit, bukan warna saja. */
export function NavigatorLegend(): ReactElement {
  const items = [
    { label: 'Belum dijawab', className: 'border-line bg-surface' },
    { label: 'Sudah dijawab', className: 'border-primary bg-soft-violet' },
    { label: 'Ditandai', className: 'border-warning bg-surface' },
    { label: 'Saat ini', className: 'border-primary bg-soft-violet ring-2 ring-primary' },
  ];
  return (
    <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted" role="list">
      {items.map((item) => (
        <li key={item.label} className="flex items-center gap-1.5">
          <span
            aria-hidden
            className={`inline-block h-3.5 w-3.5 rounded border ${item.className}`}
          />
          {item.label}
        </li>
      ))}
    </ul>
  );
}

