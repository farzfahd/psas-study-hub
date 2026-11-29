import type { ReactElement } from 'react';
import { Link } from '../lib/router';
import { countAnswered } from '../lib/attempt';
import { formatDateTime, formatPercentage } from '../lib/format';
import type { ProgressSummary, Question } from '../lib/types';
import { useApp } from '../app/context';
import { IconArrowRight, IconClipboardCheck } from './Icons';

interface ProgressPanelProps {
  summary: ProgressSummary;
  questionsByPackage: Record<string, Question[]>;
}

/**
 * Ringkasan progres lokal di beranda + empty state yang informatif.
 * Tanpa leaderboard atau perbandingan antarsiswa.
 */
export function ProgressPanel({ summary, questionsByPackage }: ProgressPanelProps): ReactElement {
  const { store } = useApp();
  const hasAny = summary.submitted.length > 0 || summary.inProgress.length > 0;

  return (
    <section aria-labelledby="progress-heading" className="card p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="progress-heading" className="text-lg font-bold text-ink">
          Progres kamu
        </h2>
        {!summary.persistent && (
          <span className="rounded-full bg-soft-cyan px-3 py-1 text-xs font-bold text-ink">
            Tidak tersimpan permanen
          </span>
        )}
      </div>

      {!hasAny ? (
        <div className="mt-4 rounded-xl border border-dashed border-line bg-canvas px-4 py-6 text-center">
          <p className="mx-auto flex max-w-md items-center justify-center gap-2 font-semibold text-ink">
            <IconClipboardCheck width={18} height={18} aria-hidden />
            Belum ada latihan yang dikerjakan.
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted">
            Pilih salah satu paket (A, B, C, MOTS, atau HOTS) untuk mulai. Jawaban otomatis
            tersimpan di browser ini setiap kali Anda memilih — tanpa login, tanpa nama.
          </p>
          <Link to="/latihan" className="btn btn-primary mt-4 inline-flex no-underline">
            Mulai latihan
            <IconArrowRight width={18} height={18} />
          </Link>
        </div>
      ) : (
        <div className="mt-4 space-y-6">
          {summary.inProgress.length > 0 && (
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wide text-muted">
                Sedang berjalan
              </h3>
              <ul className="mt-2 space-y-2" role="list">
                {summary.inProgress.map((meta) => {
                  const attempt = store.getAttempt(meta.id);
                  const questions = questionsByPackage[meta.package] ?? [];
                  const answered = attempt ? countAnswered(attempt, questions) : 0;
                  const subjectId = attempt?.subjectId ?? 'pai-xii';
                  return (
                    <li
                      key={meta.id}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-canvas px-4 py-3"
                    >
                      <div className="text-sm">
                        <p className="font-semibold text-ink">
                          Paket {meta.package} · {answered}/{questions.length} terjawab
                        </p>
                        <p className="text-muted">
                          Terakhir dibuka {formatDateTime(meta.updatedAt)}
                        </p>
                      </div>
                      <Link
                        to={
                          subjectId === 'pai-xii'
                            ? `/latihan/${meta.package}`
                            : `/subjects/${subjectId}/practice/${meta.package}`
                        }
                        className="btn btn-secondary px-4 no-underline"
                      >
                        Lanjutkan
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}

          {summary.submitted.length > 0 && (
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wide text-muted">
                Hasil terakhir
              </h3>
              <ul className="mt-2 space-y-2" role="list">
                {summary.submitted.slice(0, 5).map((meta) => (
                  <li
                    key={meta.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-canvas px-4 py-3"
                  >
                    <div className="text-sm">
                      <p className="font-semibold text-ink">
                        Paket {meta.package} ·{' '}
                        <span className="text-primary-hover">
                          {formatPercentage(meta.percentage ?? 0)}
                        </span>
                      </p>
                      <p className="text-muted">
                        {formatDateTime(meta.submittedAt ?? meta.updatedAt)}
                      </p>
                    </div>
                    <Link
                      to={`/hasil/${meta.id}`}
                      className="btn btn-secondary px-4 no-underline"
                      aria-label={`Lihat hasil dan pembahasan Paket ${meta.package}`}
                    >
                      Lihat hasil
                    </Link>
                  </li>
                ))}
              </ul>
              {summary.totalSubmitted > 5 && (
                <p className="mt-2 text-xs text-muted">
                  Menampilkan 5 dari {summary.totalSubmitted} hasil tersimpan.
                </p>
              )}
            </div>
          )}

          <p className="text-xs text-muted">
            Semua jawaban tersimpan otomatis di perangkat ini setiap kali Anda memilih opsi.
          </p>
        </div>
      )}
    </section>
  );
}
