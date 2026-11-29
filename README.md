# PSAS Study Hub

Website latihan PSAS kelas XII Semester Ganjil 2026/2027 untuk belajar mandiri tanpa login.

Runtime memakai materi terbaru dari `psas_materi_per_topik_v6`, bank soal paket dari `psas_study_hub_v5`, dan bank PAI dari `NEW/subject_modules/pai-xii` untuk validasi.

## Cakupan

| Mata pelajaran | Topik | Soal per paket |
|---|---:|---:|
| PAI dan Budi Pekerti | 5 | 40 |
| Pendidikan Pancasila | 3 | 40 |
| Bahasa Jawa | 3 | 40 |
| Matematika Wajib | 3 | 35 (25 PG + 10 PGK) |

## Menjalankan lokal

```powershell
npm install
npm run dev
```

Buka `http://localhost:5173/`.

## Pemeriksaan proyek

```powershell
npm run typecheck
npm test
npx eslint src
npm run format:check
npm run build
npm run qa
```

## Privasi

Tidak ada login, data pribadi, backend, atau tracker analitik. Jawaban dan progres disimpan di browser melalui `localStorage`; progres dapat hilang jika data situs dihapus atau browser/perangkat berganti.
