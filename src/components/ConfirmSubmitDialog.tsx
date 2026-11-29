import { useEffect, useRef, type ReactElement } from 'react';
import { IconAlert, IconX } from './Icons';

interface ConfirmSubmitDialogProps {
  open: boolean;
  answered: number;
  total: number;
  onCancel: () => void;
  onConfirm: () => void;
  submitting?: boolean;
}

/**
 * Dialog konfirmasi sebelum mengumpulkan.
 * Menampilkan jumlah soal belum dijawab; mencegah submit ganda
 * (tombol konfirmasi dinonaktifkan selama proses).
 */
export function ConfirmSubmitDialog({
  open,
  answered,
  total,
  onCancel,
  onConfirm,
  submitting = false,
}: ConfirmSubmitDialogProps): ReactElement | null {
  const cancelRef = useRef<HTMLButtonElement>(null);
  const confirmRef = useRef<HTMLButtonElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const unanswered = total - answered;

  useEffect(() => {
    if (!open) return;
    previousFocus.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    cancelRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent): void => {
      if (e.key === 'Escape' && !submitting) {
        e.preventDefault();
        onCancel();
        return;
      }
      if (e.key !== 'Tab') return;
      // Perangkap fokus sederhana di dalam dialog.
      const first = cancelRef.current;
      const last = confirmRef.current;
      if (!first || !last) return;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      previousFocus.current?.focus();
    };
  }, [open, onCancel, submitting]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-ink/50 p-4 sm:items-center"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget && !submitting) onCancel();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="dialog-title"
        aria-describedby="dialog-desc"
        className="w-full max-w-md rounded-2xl border border-line bg-surface p-6 shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4">
          <h2 id="dialog-title" className="text-lg font-bold text-ink">
            Kumpulkan latihan sekarang?
          </h2>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Tutup dialog"
            disabled={submitting}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-muted hover:bg-canvas hover:text-ink"
          >
            <IconX width={18} height={18} />
          </button>
        </div>

        <p id="dialog-desc" className="mt-3 text-sm leading-relaxed text-muted">
          Setelah dikumpulkan, jawaban terkunci dan pembahasan akan ditampilkan.{' '}
          {unanswered > 0 ? (
            <>
              Masih ada <strong className="text-warning">{unanswered} soal belum dijawab</strong>{' '}
              dari {total} soal ({answered} sudah dijawab). Soal kosong dihitung tidak benar.
            </>
          ) : (
            <>Semua {total} soal sudah dijawab.</>
          )}
        </p>

        {unanswered > 0 && (
          <p className="mt-3 flex items-start gap-2 rounded-lg bg-soft-cyan px-3 py-2 text-sm text-ink">
            <IconAlert width={16} height={16} className="mt-0.5 shrink-0 text-warning" />
            Anda tetap boleh mengumpulkan, atau kembali memeriksa terlebih dahulu.
          </p>
        )}

        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            ref={cancelRef}
            type="button"
            onClick={onCancel}
            disabled={submitting}
            className="btn btn-secondary"
          >
            Periksa lagi
          </button>
          <button
            ref={confirmRef}
            type="button"
            onClick={onConfirm}
            disabled={submitting}
            className="btn btn-primary"
          >
            {submitting ? 'Mengumpulkan…' : 'Kumpulkan sekarang'}
          </button>
        </div>
      </div>
    </div>
  );
}

