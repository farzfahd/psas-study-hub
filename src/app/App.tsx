Warning: truncated output (original token count: 15767)
Total output lines: 1618

import { useEffect, useState, type ReactElement, type ReactNode } from 'react';
import { useApp } from './context';
import { bankValidation } from '../lib/bank';
import {
  createAttempt,
  countAnswered,
  goToQuestion,
  isMarked,
  setAnswer,
  submitAttempt,
  toggleMark,
} from '../lib/attempt';
import { formatDateTime, formatPercentage } from '../lib/format';
import { getMateriTopic } from '…15567 tokens truncated…string;
}): ReactElement {
  return (
    <Page>
      <section className="card mx-auto max-w-xl p-8 text-center">
        <h1 className="text-2xl font-bold text-ink">Halaman tidak ditemukan</h1>
        <p className="mt-2 text-muted">{message}</p>
        <Link to="/" className="btn btn-primary mt-5 no-underline">
          Kembali ke beranda
        </Link>
      </section>
    </Page>
  );
}

