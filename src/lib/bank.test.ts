import { describe, expect, it } from 'vitest';
import { bankValidation, validateBank } from './bank';
import rawBank from '../../NEW/subject_modules/pai-xii/question_bank_pai_xii.json';

describe('question bank validation', () => {
  it('accepts the authoritative 120-question bank', () => {
    expect(bankValidation.ok).toBe(true);
    if (!bankValidation.ok) return;
    expect(bankValidation.bank.questions).toHaveLength(120);
    expect(bankValidation.bank.version).toBe('2.0.0');
    expect(bankValidation.bank.package_count).toEqual({ A: 40, B: 40, C: 40 });
  });

  it('rejects a bank with the wrong total', () => {
    const invalid = { ...(rawBank as object), questions: [] };
    const result = validateBank(invalid);
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.errors[0]).toContain('120');
  });
});

