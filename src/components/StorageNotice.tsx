import { useState, type ReactElement } from 'react';
import { IconAlert, IconX } from './Icons';

/**
 * Peringatan fallback penyimpanan: muncul hanya bila localStorage tidak
 * tersedia. Aplikasi tetap bisa dipakai sementara tanpa progres tersimpan.
 */
export function StorageNotice({ persistent }: { persistent: boolean }): ReactElement | null {
  const [dismissed, setDismissed] = useState(false);
  if (persistent || dismissed) return null;

  return (
    <div
      role="status"
      className="border-b border-warning/40 bg-soft-cyan px-4 py-3 text-center text-sm text-ink sm:px-6"
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-2 gap-y-1">
        <span className="inline-flex items-center gap-1.5 font-semibold text-warning">
          <IconAlert width={16} height={16} />
          Penyimpanan browser tidak tersedia
        </span>
        <span>
          — latihan tetap bisa dikerjakan, tetapi jawaban tidak akan tersimpan setelah tab ditutup.
        </span>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          className="ml-auto inline-flex h-9 w-9 items-center justify-center rounded-lg text-ink hover:bg-surface"
          aria-label="Tutup peringatan penyimpanan"
        >
          <IconX width={16} height={16} />
        </button>
      </div>
    </div>
  );
}

