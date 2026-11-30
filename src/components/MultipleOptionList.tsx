import type { ReactElement } from 'react';
import type { OptionId, Question } from '../lib/types';
import { RichText } from './RichText';

interface MultipleOptionListProps {
  question: Question;
  selected: OptionId[];
  onToggle: (optionId: OptionId) => void;
}

export function MultipleOptionList({
  question,
  selected,
  onToggle,
}: MultipleOptionListProps): ReactElement {
  return (
    <fieldset className="mt-5">
      <legend className="text-sm font-semibold text-muted">
        Pilih semua pernyataan yang benar.
      </legend>
      <div className="mt-3 flex flex-col gap-2.5">
        {question.options.map((option) => {
          const checked = selected.includes(option.id);
          return (
            <label
              key={option.id}
              className={`flex min-h-14 cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 transition-colors has-[input:focus-visible]:outline has-[input:focus-visible]:outline-[3px] has-[input:focus-visible]:outline-primary ${checked ? 'border-primary bg-soft-violet' : 'border-line bg-surface hover:border-primary hover:bg-soft-violet/60'}`}
            >
              <input
                type="checkbox"
                checked={checked}
                onChange={() => onToggle(option.id)}
                className="h-5 w-5 accent-primary"
              />
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border text-sm font-bold ${checked ? 'border-primary bg-primary text-white' : 'border-line bg-canvas text-muted'}`}
              >
                {option.id}
              </span>
              <span className="flex-1 text-[0.9375rem] leading-relaxed text-ink">
                <RichText text={option.text} />
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

