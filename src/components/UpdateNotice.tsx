import { useState, type ReactElement } from 'react';
import { LATEST_CHANGE } from '../content/changelog';
import { Link } from '../lib/router';
import { IconInfo, IconX } from './Icons';

/** Pemberitahuan satu baris yang dapat ditutup tanpa mengganggu latihan. */
export function UpdateNotice(): ReactElement | null {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;

  return (
    <div className="mb-6 rounded-2xl border border-primary/15 bg-soft-violet px-4 py-3 text-sm text-ink">
      <div className="flex items-start gap-3">
        <IconInfo className="mt-0.5 shrink-0 text-primary" width={18} height={18} />
        <p className="min-w-0 flex-1 leading-relaxed">
          <strong>Pembaruan terbaru:</strong> {LATEST_CHANGE.title} · {LATEST_CHANGE.date},{' '}
          {LATEST_CHANGE.time}.{' '}
          <Link to="/logs" className="font-bold text-primary-hover underline">
            Lihat detail Logs
          </Link>
        </p>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-muted hover:bg-surface hover:text-ink"
          aria-label="Tutup pemberitahuan pembaruan"
        >
          <IconX width={16} height={16} />
        </button>
      </div>
    </div>
  );
}

