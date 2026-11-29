import type { ReactElement } from 'react';
import { Link } from '../lib/router';
import type { MateriTopic } from '../lib/types';
import { IconArrowRight, IconBook } from './Icons';

/** Baris/kartu topik materi untuk daftar di beranda & halaman materi. */
export function TopicCard({ topic }: { topic: MateriTopic }): ReactElement {
  const [from, to] = topic.indicatorRange;
  return (
    <article className="card flex flex-col gap-3 p-5">
      <div className="flex items-start gap-3">
        <span
          aria-hidden
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-soft-cyan text-ink"
        >
          <IconBook width={18} height={18} />
        </span>
        <div className="min-w-0">
          <h3 className="text-base font-bold leading-snug text-ink">{topic.title}</h3>
          <p className="mt-0.5 text-xs font-medium text-muted">
            Indikator {from}–{to}
          </p>
        </div>
      </div>

      {topic.externalSource && (
        <p>
          <span className="inline-block rounded-full border border-cyan bg-soft-cyan px-2.5 py-0.5 text-xs font-bold text-ink">
            Sumber tambahan
          </span>
        </p>
      )}

      <p className="flex-1 text-sm leading-relaxed text-muted">{topic.summary}</p>

      <Link
        to={`/materi/${topic.slug}`}
        className="btn btn-secondary w-full no-underline"
        aria-label={`Pelajari materi ${topic.title}`}
      >
        Pelajari
        <IconArrowRight width={18} height={18} />
      </Link>
    </article>
  );
}

