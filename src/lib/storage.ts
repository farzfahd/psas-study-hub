import type { Attempt, AttemptMeta, PackageId, ProgressSummary } from './types';

/**
 * Penyimpanan progres lokal (localStorage) dengan fallback memori.
 *
 * - Key di-namespacing memakai guest_session_id:
 *     psas_pai:<sid>:attempt:index  → daftar ID attempt (urut terbaru)
 *     psas_pai:<sid>:attempt:<id>   → JSON satu attempt
 * - Tidak ada data yang dikirim ke server; tidak ada tracker analitik.
 * - Jika localStorage tidak tersedia (diblokir/penuh), semua operasi tetap
 *   berjalan di memori: pengerjaan sementara dimungkinkan, tetapi progres
 *   hilang saat tab ditutup (UI menampilkan peringatan).
 */

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

const PREFIX = 'psas_pai';
const INDEX_SUFFIX = 'attempt:index';
const ATTEMPT_PREFIX = 'attempt:';

function keyIndex(sid: string): string {
  return `${PREFIX}:${sid}:${INDEX_SUFFIX}`;
}

function keyAttempt(sid: string, attemptId: string): string {
  return `${PREFIX}:${sid}:${ATTEMPT_PREFIX}${attemptId}`;
}

export interface ProgressStore {
  /** true bila progres benar-benar tertulis ke localStorage. */
  readonly persistent: boolean;
  readonly sessionId: string;
  listAttempts(): Attempt[];
  getAttempt(id: string): Attempt | null;
  saveAttempt(attempt: Attempt): void;
  /** Attempt berjalan terbaru untuk suatu paket (untuk melanjutkan). */
  getInProgress(pkg: PackageId, subjectId?: string): Attempt | null;
  summary(): ProgressSummary;
}

/**
 * Buat store. `storage = null` atau operasi yang selalu gagal → mode memori.
 * Pemilihan storage diuji per operasi, sehingga kegagalan menengah jalan
 * (mis. kuota penuh) juga otomatis jatuh ke memori tanpa crash.
 */
export function createProgressStore(sessionId: string, storage: StorageLike | null): ProgressStore {
  const memory = new Map<string, Attempt>();
  let index: string[] = [];
  let persistent = storage !== null;

  const readIndex = (): void => {
    if (!storage) return;
    try {
      const raw = storage.getItem(keyIndex(sessionId));
      if (!raw) {
        index = [];
        return;
      }
      const parsed: unknown = JSON.parse(raw);
      index = Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
    } catch {
      index = [];
    }
  };

  const writeIndex = (): void => {
    if (!storage) return;
    try {
      storage.setItem(keyIndex(sessionId), JSON.stringify(index));
    } catch {
      persistent = false;
    }
  };

  const writeAttempt = (attempt: Attempt): void => {
    if (!storage) return;
    try {
      storage.setItem(keyAttempt(sessionId, attempt.id), JSON.stringify(attempt));
    } catch {
      persistent = false;
    }
  };

  // Muat semua attempt yang tersimpan ke memori (sumber kebenaran sesi ini).
  readIndex();
  if (storage) {
    for (const id of index) {
      try {
        const raw = storage.getItem(keyAttempt(sessionId, id));
        if (!raw) continue;
        const parsed: unknown = JSON.parse(raw);
        if (
          typeof parsed === 'object' &&
          parsed !== null &&
          typeof (parsed as Attempt).id === 'string' &&
          (parsed as Attempt).status !== undefined
        ) {
          memory.set(id, parsed as Attempt);
        }
      } catch {
        // JSON rusak → abaikan entry tersebut, jangan crash.
      }
    }
  }

  const sortedAttempts = (): Attempt[] =>
    [...memory.values()].sort((a, b) => (a.updatedAt < b.updatedAt ? 1 : -1));

  return {
    get persistent() {
      return persistent;
    },
    sessionId,

    listAttempts(): Attempt[] {
      return sortedAttempts();
    },

    getAttempt(id: string): Attempt | null {
      return memory.get(id) ?? null;
    },

    saveAttempt(attempt: Attempt): void {
      const isNew = !memory.has(attempt.id);
      memory.set(attempt.id, attempt);
      if (isNew && !index.includes(attempt.id)) {
        index = [...index, attempt.id];
        writeIndex();
      }
      writeAttempt(attempt);
    },

    getInProgress(pkg: PackageId, subjectId?: string): Attempt | null {
      const matches = sortedAttempts().filter(
        (a) =>
          a.package === pkg &&
          a.status === 'in_progress' &&
          (subjectId === undefined ||
            a.subjectId === subjectId ||
            (!a.subjectId && subjectId === 'pai-xii')),
      );
      return matches[0] ?? null;
    },

    summary(): ProgressSummary {
      const all = sortedAttempts();
      const toMeta = (a: Attempt): AttemptMeta => ({
        id: a.id,
        package: a.package,
        status: a.status,
        updatedAt: a.updatedAt,
        submittedAt: a.submittedAt,
        percentage: a.result?.percentage ?? null,
      });
      const submitted = all.filter((a) => a.status === 'submitted');
      return {
        submitted: submitted.map(toMeta),
        inProgress: all.filter((a) => a.status === 'in_progress').map(toMeta),
        totalSubmitted: submitted.length,
        persistent,
      };
    },
  };
}

/** localStorage bawaan browser; null bila tidak ada/disabled. */
export function getDefaultStorage(): StorageLike | null {
  try {
    if (typeof localStorage === 'undefined') return null;
    // Uji tulis-baca untuk mendeteksi mode privasi / kuota 0.
    const probe = `${PREFIX}:probe`;
    localStorage.setItem(probe, '1');
    localStorage.removeItem(probe);
    return localStorage;
  } catch {
    return null;
  }
}

