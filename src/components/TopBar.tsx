import type { ReactElement } from 'react';
import { Link, useRouter } from '../lib/router';
import { IconBook, IconClipboardCheck, IconHistory, IconHome } from './Icons';

const NAV = [
  { to: '/', label: 'Beranda', icon: IconHome, badge: undefined },
  { to: '/subjects', label: 'Mapel', icon: IconBook, badge: undefined },
  { to: '/latihan', label: 'Latihan', icon: IconClipboardCheck, badge: undefined },
  { to: '/logs', label: 'Logs', icon: IconHistory, badge: 'Baru' },
] as const;

/** Top bar: wordmark PSAS Study Hub dan navigasi modul belajar. */
export function TopBar(): ReactElement {
  const { path } = useRouter();

  const isActive = (to: string): boolean =>
    to === '/' ? path === '/' : path === to || path.startsWith(`${to}/`);

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-surface/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <Link
            to="/"
            className="flex items-center gap-2 rounded-lg px-1 py-1 font-bold text-ink no-underline"
          >
            <span
              aria-hidden
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary text-sm font-bold text-white"
            >
              P
            </span>
            <span className="truncate text-base sm:text-lg">PSAS Study Hub</span>
          </Link>
          <span className="hidden shrink-0 rounded-full border border-line bg-soft-violet px-3 py-1 text-xs font-semibold text-primary-hover sm:inline">
            Belajar lintas mapel
          </span>
        </div>

        <nav aria-label="Navigasi utama" className="flex items-center gap-1">
          {NAV.map(({ to, label, icon: Icon, badge }) => {
            const active = isActive(to);
            return (
              <Link
                key={to}
                to={to}
                aria-current={active ? 'page' : undefined}
                className={`flex min-h-11 items-center gap-1.5 rounded-lg px-2.5 py-2 text-sm font-semibold no-underline transition-colors sm:px-3 ${
                  active
                    ? 'bg-soft-violet text-primary-hover'
                    : 'text-muted hover:bg-soft-violet hover:text-primary-hover'
                }`}
              >
                <Icon width={18} height={18} />
                <span className="hidden sm:inline">{label}</span>
                <span className="sr-only sm:hidden">{label}</span>
                {badge && (
                  <span className="hidden rounded-full bg-cyan px-1.5 py-0.5 text-[10px] font-bold text-white sm:inline">
                    {badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>
      <div className="border-t border-line px-4 py-1.5 text-center text-xs font-medium text-muted sm:hidden">
        PSAS Study Hub · Semester Ganjil 2026
      </div>
    </header>
  );
}

