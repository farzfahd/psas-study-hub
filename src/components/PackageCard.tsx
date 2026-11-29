import type { ReactElement } from 'react';
import { Link } from '../lib/router';
import type { CorePackageId, ProgressSummary } from '../lib/types';
import { IconArrowRight } from './Icons';

const DESCRIPTIONS: Record<CorePackageId, string> = {
  A: 'Paket latihan pertama dengan 40 soal pilihan ganda.',
  B: 'Paket latihan kedua: indikator sama, konteks soal berbeda.',
  C: 'Paket latihan ketiga: indikator sama, redaksi berbeda.',
};

interface PackageCardProps {
  pkg: CorePackageId;
  summary?: ProgressSummary;
}

/** Kartu paket A/B/C — tiga kartu dibuat visual setara (tidak ada yang “lebih sulit”). */
export function PackageCard({ pkg, summary }: PackageCardProps): ReactElement {
  const inProgress = summary?.inProgress.find((a) => a.package === pkg);
  const latest = summary?.submitted.find((a) => a.package === pkg);

  return (
    <article className="card flex h-full flex-col p-5">
      <div className="flex items-start justify-between gap-3">
        <span
          aria-hidden
          className="flex h-12 w-12 items-center justify-center rounded-xl bg-soft-violet text-xl font-bold text-primary"
        >
          {pkg}
        </span>
        {inProgress && (
          <span className="rounded-full bg-soft-cyan px-2.5 py-1 text-xs font-semibold text-ink">
            Sedang berjalan
          </span>
        )}
      </div>
      <h3 className="mt-4 text-lg font-bold text-ink">Paket {pkg}</h3>
      <p className="mt-1 text-sm text-muted">40 soal · pilihan ganda A–E</p>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{DESCRIPTIONS[pkg]}</p>

      {latest && !inProgress && (
        <p className="mt-3 rounded-lg bg-canvas px-3 py-2 text-sm text-ink">
          Hasil terakhir: <strong>{latest.percentage ?? 0}%</strong>
        </p>
      )}

      <Link
        to={`/latihan/${pkg}`}
        className="btn btn-primary mt-4 w-full no-underline"
        aria-label={`${inProgress ? 'Lanjutkan' : 'Mulai'} Paket ${pkg} — 40 soal`}
      >
        {inProgress ? 'Lanjutkan' : 'Mulai'} Paket {pkg}
        <IconArrowRight width={18} height={18} />
      </Link>
    </article>
  );
}
