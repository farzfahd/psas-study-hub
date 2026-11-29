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

## Catatan penting

1. Soal dibuat ulang dengan konteks dan redaksi berbeda; bukan salinan soal latihan di buku.
2. Materi indikator 17–24 (silaturahmi dan adab bertetangga) memakai sumber eksternal karena tidak ditemukan cakupan rinci yang memadai dalam buku PAI XI dan XII yang diunggah. Sumber tersebut ditandai di pemetaan dan halaman materi.
3. Ada ketidakkonsistenan tentang pendiri PERSIS pada sebagian ringkasan/soal latihan di buku PAI XII. Bank soal memakai keterangan bagian uraian yang lebih rinci dan konfirmasi portal resmi PERSIS: pendiri PERSIS adalah Haji Zamzam dan Haji Muhammad Yunus; Ahmad Hassan adalah tokoh/guru penting.
4. Untuk SDI/SI, bank soal membedakan pendiri SDI (Haji Samanhudi) dan peran H.O.S. Tjokroaminoto dalam perkembangan Sarekat Islam.
5. Konten disusun untuk latihan belajar, bukan untuk ujian berpengamanan tinggi atau penilaian resmi sekolah.

## Privasi

Tidak ada login, data pribadi, backend, atau tracker analitik. Jawaban dan progres disimpan di browser melalui `localStorage`; progres dapat hilang jika data situs dihapus atau browser/perangkat berganti.

