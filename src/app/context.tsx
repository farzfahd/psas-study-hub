import { createContext, useContext, useMemo, type ReactNode } from 'react';
import { bankValidation } from '../lib/bank';
import { ensureGuestSession, type GuestSession } from '../lib/session';
import { createProgressStore, getDefaultStorage, type ProgressStore } from '../lib/storage';
import type { QuestionBank } from '../lib/types';

export interface AppContextValue {
  bank: QuestionBank;
  session: GuestSession;
  store: ProgressStore;
}

const AppContext = createContext<AppContextValue | null>(null);

/**
 * Menyambungkan bank tervalidasi, sesi anonim, dan penyimpanan lokal.
 * Dipanggil hanya setelah validasi bank lolos (lihat App.tsx).
 */
export function AppProvider({ children }: { children: ReactNode }): ReactNode {
  const value = useMemo<AppContextValue>(() => {
    if (!bankValidation.ok) {
      // Seharusnya tidak terjadi; App menampilkan layar error sebelum provider ini dipasang.
      throw new Error('Bank soal tidak valid; provider tidak boleh dipasang.');
    }
    const session = ensureGuestSession();
    const store = createProgressStore(session.id, getDefaultStorage());
    return { bank: bankValidation.bank, session, store };
  }, []);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp harus dipakai di dalam AppProvider');
  return ctx;
}

