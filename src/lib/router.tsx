import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type AnchorHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react';

/**
 * Router hash kecil tanpa dependensi.
 * Hash dipilih agar statis (bisa dibagikan lewat tautan) tanpa konfigurasi
 * server rewrite. Contoh: #/materi/silaturahmi, #/latihan/A, #/hasil/<id>.
 */

type RouterValue = {
  path: string;
  segments: string[];
  navigate: (to: string, opts?: { replace?: boolean }) => void;
};

const RouterContext = createContext<RouterValue | null>(null);

function readHash(): string {
  const raw = window.location.hash.replace(/^#/, '');
  if (raw === '' || raw === '/') return '/';
  return raw.startsWith('/') ? raw : `/${raw}`;
}

export function RouterProvider({ children }: { children: ReactNode }): ReactNode {
  const [path, setPath] = useState<string>(() => readHash());

  useEffect(() => {
    const onChange = (): void => setPath(readHash());
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  const navigate = useCallback((to: string, opts?: { replace?: boolean }) => {
    const next = to.startsWith('/') ? to : `/${to}`;
    const hash = `#${next}`;
    if (opts?.replace) {
      window.location.replace(hash);
      setPath(next);
    } else if (window.location.hash === hash) {
      setPath(next);
    } else {
      window.location.hash = next;
    }
  }, []);

  const segments = useMemo(
    () =>
      path
        .split('/')
        .filter((s) => s !== '')
        .map(decodeURIComponent),
    [path],
  );

  const value = useMemo<RouterValue>(
    () => ({ path, segments, navigate }),
    [path, segments, navigate],
  );

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

export function useRouter(): RouterValue {
  const ctx = useContext(RouterContext);
  if (!ctx) throw new Error('useRouter harus dipakai di dalam RouterProvider');
  return ctx;
}

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { to: string };

/** Tautan internal hash: tetap tautan biasa (bisa dibuka di tab baru). */
export function Link({ to, onClick, children, ...rest }: LinkProps): ReactNode {
  const href = `#${to.startsWith('/') ? to : `/${to}`}`;
  const handleClick = (e: MouseEvent<HTMLAnchorElement>): void => {
    onClick?.(e);
    if (e.defaultPrevented) return;
    // Biarkan modifier klik (ctrl/cmd/shift) bekerja secara alami.
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
  };
  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}

