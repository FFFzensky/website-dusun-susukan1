import { initializeApp, type FirebaseApp } from 'firebase/app'
import {
  connectFirestoreEmulator,
  initializeFirestore,
  persistentLocalCache,
  persistentSingleTabManager,
  type Firestore,
} from 'firebase/firestore'

/**
 * Konfigurasi Firebase diambil dari file `.env.local` (lihat `.env.example`).
 * Kalau VITE_FIREBASE_PROJECT_ID kosong, website berjalan dalam MODE DEMO:
 * semua data disimpan di localStorage browser (cocok untuk mencoba-coba).
 */
const config = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

export const konfigurasi = { ...config, apiKey: config.apiKey || 'demo-key' }

export const pakaiEmulator = import.meta.env.VITE_FIREBASE_EMULATOR === 'true'

export const firebaseAktif = Boolean(config.projectId)

let app: FirebaseApp | null = null
let db: Firestore | null = null

if (firebaseAktif) {
  app = initializeApp(konfigurasi)
  db = initializeFirestore(app, {
    // Simpan salinan data di browser supaya kunjungan berikutnya langsung tampil.
    // Jangan pakai persistentMultipleTabManager: semua tab jadi berbagi satu koneksi milik satu tab.
    // Kalau tab itu belum login, tab admin ikut ditolak server dan login gagal / keluar sendiri.
    // Dengan single tab, tab kedua dst. memakai koneksi sendiri (salinannya hanya di memori).
    localCache: pakaiEmulator ? undefined : persistentLocalCache({ tabManager: persistentSingleTabManager({}) }),
  })
  if (pakaiEmulator) {
    connectFirestoreEmulator(db, '127.0.0.1', 8080)
  }
}

export { app, db }
