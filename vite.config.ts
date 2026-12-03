import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, loadEnv } from 'vite'

const WAJIB = ['VITE_FIREBASE_API_KEY', 'VITE_FIREBASE_AUTH_DOMAIN', 'VITE_FIREBASE_PROJECT_ID', 'VITE_FIREBASE_APP_ID']

// https://vite.dev/config/
export default defineConfig(({ command, mode }) => {
  // Tanpa ini, build yang konfigurasinya kosong akan terbit diam-diam dalam mode demo.
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  const kurang = WAJIB.filter((k) => !env[k])
  if (command === 'build' && kurang.length > 0) {
    throw new Error(`Konfigurasi Firebase belum diisi: ${kurang.join(', ')}. Lihat PANDUAN-GITHUB-PAGES.md langkah 2.`)
  }
  return {
    plugins: [react(), tailwindcss()],
    // Encoder WebP memuat file .wasm sendiri; jangan di-bundle ulang saat npm run dev.
    optimizeDeps: { exclude: ['@jsquash/webp'] },
    // SDK Firestore cukup besar (±600 KB sebelum gzip); halaman admin sudah dipisah ke chunk sendiri.
    build: { chunkSizeWarningLimit: 1000 },
  }
})
