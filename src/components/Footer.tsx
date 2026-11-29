import type { ReactElement } from 'react';
import { Link } from '../lib/router';

/**
 * Catatan privasi + atribusi sumber. Ditampilkan di setiap halaman.
 * Progres hanya di browser/perangkat ini; tidak ada data yang dikirim ke server.
 */
export function Footer(): ReactElement {
  return (
    <footer className="mt-16 border-t border-line bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-8 text-sm text-muted sm:px-6">
        <p className="max-w-3xl">
          <strong className="text-ink">Progres tersimpan di browser/perangkat ini saja.</strong>{' '}
          Jawaban, attempt, dan hasil latihan disimpan secara lokal (localStorage) dan tidak dikirim
          ke server mana pun. Progres dapat hilang jika data situs dihapus, Anda menggunakan
          perangkat/browser lain, atau penyimpanan browser tidak tersedia.
        </p>
        <p className="mt-3 max-w-3xl">
          Tanpa login, tanpa nama/email/nomor HP, dan tanpa pelacak analitik. Cookie{' '}
          <code className="rounded bg-canvas px-1 py-0.5 text-xs">guest_session_id</code> hanya
          penanda acak untuk menamai progres Anda — bukan autentikasi.
        </p>
        <p className="mt-3 max-w-3xl">
          Konten materi dan soal disusun dari kisi-kisi PSAS serta buku PAI kelas X–XII dan sumber
          tambahan yang tercantum di setiap halaman materi. Lihat dokumen proyek{' '}
          <code className="rounded bg-canvas px-1 py-0.5 text-xs">SOURCES.md</code> untuk register
          sumber lengkap.
        </p>
        <p className="mt-4 text-xs">
          Latihan belajar mandiri untuk teman sekelas — bukan sistem ujian resmi sekolah.{' '}
          <Link to="/subjects" className="font-semibold text-primary-hover underline">
            Mapel
          </Link>{' '}
          ·{' '}
          <Link to="/latihan" className="font-semibold text-primary-hover underline">
            Latihan
          </Link>
        </p>
      </div>
    </footer>
  );
}

