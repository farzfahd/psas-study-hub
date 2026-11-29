/**
 * Identitas anonim browser (guest session).
 *
 * PENTING — batas keamanan:
 * - Cookie ini HANYA penanda acak agar progres bisa dinamai dan dipulihkan
 *   di browser yang sama. BUKAN autentikasi, BUKAN kontrol keamanan,
 *   dan tidak membuktikan siapa pun.
 * - Cookie yang dibuat dari JavaScript TIDAK BISA diberi atribut HttpOnly.
 *   Jika nanti ada backend, server yang sebaiknya menerbitkan cookie HttpOnly.
 * - Cookie hanya menyimpan UUID kecil; seluruh jawaban/attempt disimpan di
 *   localStorage (kapasitas cookie sangat terbatas ~4KB).
 * - Tidak ada data pribadi (nama, email, nomor HP) yang diminta atau disimpan.
 */

export const SESSION_COOKIE = 'guest_session_id';
/** 180 hari — masa berlaku yang wajar untuk latihan satu semester. */
export const SESSION_MAX_AGE_DAYS = 180;

function randomUuid(): string {
  const c = globalThis.crypto;
  if (c && typeof c.randomUUID === 'function') {
    return c.randomUUID();
  }
  // Fallback untuk lingkungan tanpa crypto.randomUUID (tetap acak, bukan PII).
  const bytes = new Uint8Array(16);
  c.getRandomValues(bytes);
  bytes[6] = ((bytes[6] ?? 0) & 0x0f) | 0x40;
  bytes[8] = ((bytes[8] ?? 0) & 0x3f) | 0x80;
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

export function readCookie(name: string, cookieString?: string): string | null {
  const source = cookieString ?? (typeof document === 'undefined' ? '' : document.cookie);
  for (const part of source.split(';')) {
    const eq = part.indexOf('=');
    if (eq === -1) continue;
    const key = part.slice(0, eq).trim();
    if (key === name) {
      try {
        return decodeURIComponent(part.slice(eq + 1).trim());
      } catch {
        return part.slice(eq + 1).trim();
      }
    }
  }
  return null;
}

export function buildSessionCookie(value: string, _now: Date = new Date()): string {
  const maxAge = SESSION_MAX_AGE_DAYS * 24 * 60 * 60;
  const secure =
    typeof location !== 'undefined' && location.protocol === 'https:' ? '; Secure' : '';
  // Path=/ agar berlaku di seluruh halaman; SameSite=Lax untuk mitigasi CSRF sederhana.
  return `${SESSION_COOKIE}=${encodeURIComponent(value)}; Path=/; Max-Age=${maxAge}; SameSite=Lax${secure}`;
}

export interface GuestSession {
  id: string;
  /** false = cookie tidak tersedia; id hanya hidup di memori tab ini. */
  persistent: boolean;
}

/**
 * Ambil atau buat guest_session_id.
 * Gagal membaca/menulis cookie tidak menghalangi aplikasi berjalan —
 * hanya progres yang tidak dapat dipulihkan setelah reload.
 */
export function ensureGuestSession(): GuestSession {
  try {
    const existing = readCookie(SESSION_COOKIE);
    if (existing && existing.trim() !== '') {
      return { id: existing, persistent: true };
    }
  } catch {
    // Lanjutkan dengan id memori.
  }
  const id = randomUuid();
  try {
    if (typeof document !== 'undefined') {
      document.cookie = buildSessionCookie(id);
      // Verifikasi bahwa cookie benar-benar tersimpan.
      const written = readCookie(SESSION_COOKIE);
      if (written === id) {
        return { id, persistent: true };
      }
    }
  } catch {
    // Cookie diblokir (mis. mode privasi ketat).
  }
  return { id, persistent: false };
}

