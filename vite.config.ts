import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // SDK Firestore cukup besar (±600 KB sebelum gzip); halaman admin sudah dipisah ke chunk sendiri.
  build: { chunkSizeWarningLimit: 1000 },
})
