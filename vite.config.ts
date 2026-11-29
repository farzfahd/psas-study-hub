import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Konfigurasi utama Vite + Vitest.
// - Tanpa backend: hanya build statis.
// - question_bank.json diimpor langsung dari root proyek (sumber data otoritatif).
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // GitHub Pages serves this project from /psas-study-hub/.
  // Keep the root path for local development and previews.
  base: process.env.GITHUB_ACTIONS ? '/psas-study-hub/' : '/',
  build: {
    target: 'es2022',
  },
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts'],
    // Bank soal asli diuji lewat import JSON; tidak ada mock jaringan.
  },
});

