import type { ReactElement } from 'react';
import type { OptionId, Question } from '../lib/types';
import { IconCheck } from './Icons';
import { RichText } from './RichText';

interface OptionListProps {
  question: Question;
  selected: OptionId | null;
  onSelect: (optionId: OptionId) => void;
  /** Set true hanya di layar hasil (menampilkan status benar/salah). */
  disabled?: boolean;
}

/**
 * Pilihan A–E sebagai radio group berupa kartu yang mudah diklik.
 * Radio native → navigasi panah keyboard bekerja secara bawaan.
 */
export function OptionList({
  question,
  selected,
  onSelect,
  disabled = false,
}: OptionListProps): ReactElement {
  const name = `answer-${question.id}`;

  return (
    <fieldset className="mt-5" disabled={disabled}>
      <legend className="sr-only">Pilihan jawaban untuk soal ini</legend>
      <div className="flex flex-col gap-2.5">
        {question.options.map((opt) => {
          const isChecked = selected === opt.id;
          return (
            <label
              key={opt.id}
              className={`flex min-h-14 cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 transition-colors has-[input:focus-visible]:outline has-[input:focus-visible]:outline-[3px] has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-primary ${
                isChecked
                  ? 'border-primary bg-soft-violet'
                  : 'border-line bg-surface hover:border-primary hover:bg-soft-violet/60'
              } ${disabled ? 'cursor-default' : ''}`}
            >
              <input
                type="radio"
                name={name}
                value={opt.id}
                checked={isChecked}
                onChange={() => onSelect(opt.id)}
                disabled={disabled}
                className="sr-only"
              />
              <span
                aria-hidden
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border text-sm font-bold ${
                  isChecked
                    ? 'border-primary bg-primary text-white'
                    : 'border-line bg-canvas text-muted'
                }`}
              >
                {opt.id}
              </span>
              <span className="flex-1 text-[0.9375rem] leading-relaxed text-ink">
                <RichText text={opt.text} />
              </span>
              {isChecked && (
                <span aria-hidden className="shrink-0 text-primary">
                  <IconCheck width={20} height={20} />
                </span>
              )}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

