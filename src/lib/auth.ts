import { useSyncExternalStore } from 'react'
import {
  browserLocalPersistence,
  browserSessionPersistence,
  connectAuthEmulator,
  getAuth,
  onAuthStateChanged,
  sendPasswordResetEmail,
  setPersistence,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth'
import { doc, getDoc } from 'firebase/firestore'
import { app, db, firebaseAktif, pakaiEmulator } from './firebase'

const auth = app ? getAuth(app) : null
if (auth && pakaiEmulator) connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true })

/**
 * Login admin.
 *
 * - Firebase aktif: login pakai Firebase Authentication (email + kata sandi).
 *   Akun hanya dianggap admin kalau ada dokumen `admins/{uid}` di Firestore
 *   (dibuat manual oleh pemilik proyek — lihat README). Aturan keamanan Firestore
 *   juga memeriksa hal yang sama, jadi data tidak bisa diubah tanpa akun admin.
 *
 * - Mode demo: nama pengguna & sandi dari `.env.local` (VITE_ADMIN_USER/VITE_ADMIN_PASS).
 *   Hanya untuk mencoba — BUKAN pengamanan sungguhan.
 */

export type Session = { uid: string; nama: string; email: string }

const DEMO_USER = import.meta.env.VITE_ADMIN_USER || 'admin.susukan1'
const DEMO_PASS = import.meta.env.VITE_ADMIN_PASS || 'susukan1'
const KEY = 'susukan1:session'

let current: Session | null = null
let ready = !firebaseAktif
const listeners = new Set<() => void>()
const emit = () => listeners.forEach((l) => l())

if (!firebaseAktif) {
  try {
    const raw = sessionStorage.getItem(KEY) ?? localStorage.getItem(KEY)
    current = raw ? (JSON.parse(raw) as Session) : null
  } catch {
    current = null
  }
} else if (auth) {
  onAuthStateChanged(auth, async (user) => {
    if (!user) {
      current = null
    } else {
      const admin = await cekAdmin(user.uid)
      current = admin ? { uid: user.uid, email: user.email ?? '', nama: admin.nama || user.email || 'Admin' } : null
      if (!admin) await signOut(auth!)
    }
    ready = true
    emit()
  })
}

async function cekAdmin(uid: string): Promise<{ nama?: string } | null> {
  try {
    const snap = await getDoc(doc(db!, 'admins', uid))
    return snap.exists() ? (snap.data() as { nama?: string }) : null
  } catch {
    return null
  }
}

/** Kembalikan pesan error (string) kalau gagal, atau null kalau berhasil. */
export async function login(user: string, pass: string, ingat: boolean): Promise<string | null> {
  if (!firebaseAktif || !auth) {
    if (user.trim() !== DEMO_USER || pass !== DEMO_PASS) return 'Nama pengguna atau kata sandi salah.'
    current = { uid: 'demo', email: DEMO_USER, nama: '[Nama Admin]' }
    try {
      ;(ingat ? localStorage : sessionStorage).setItem(KEY, JSON.stringify(current))
    } catch {
      /* ignore */
    }
    emit()
    return null
  }
  try {
    await setPersistence(auth, ingat ? browserLocalPersistence : browserSessionPersistence)
    const cred = await signInWithEmailAndPassword(auth, user.trim(), pass)
    const admin = await cekAdmin(cred.user.uid)
    if (!admin) {
      await signOut(auth)
      return 'Akun ini belum terdaftar sebagai admin dusun.'
    }
    current = { uid: cred.user.uid, email: cred.user.email ?? '', nama: admin.nama || cred.user.email || 'Admin' }
    ready = true
    emit()
    return null
  } catch (e) {
    const code = (e as { code?: string }).code ?? ''
    if (code.includes('invalid-credential') || code.includes('wrong-password') || code.includes('user-not-found'))
      return 'Email atau kata sandi salah.'
    if (code.includes('too-many-requests')) return 'Terlalu banyak percobaan. Coba lagi beberapa menit lagi.'
    if (code.includes('network')) return 'Tidak tersambung ke internet.'
    return 'Gagal masuk. Coba lagi.'
  }
}

/** Kirim email untuk membuat kata sandi baru. Mengembalikan pesan error, atau null kalau berhasil. */
export async function kirimResetSandi(email: string): Promise<string | null> {
  if (!auth) return 'Tidak tersedia di mode demo.'
  if (!email.trim()) return 'Isi email dulu, lalu tekan “Lupa kata sandi?”.'
  try {
    await sendPasswordResetEmail(auth, email.trim())
    return null
  } catch (e) {
    const code = (e as { code?: string }).code ?? ''
    if (code.includes('user-not-found')) return null // jangan bocorkan email mana yang terdaftar
    if (code.includes('invalid-email')) return 'Format email tidak benar.'
    if (code.includes('network')) return 'Tidak tersambung ke internet.'
    return 'Gagal mengirim email. Coba lagi nanti.'
  }
}

export async function logout() {
  current = null
  emit() // tutup halaman admin dulu supaya tidak ada data yang dibaca tanpa izin
  if (firebaseAktif && auth) await signOut(auth)
  try {
    sessionStorage.removeItem(KEY)
    localStorage.removeItem(KEY)
  } catch {
    /* ignore */
  }
  emit()
}

function subscribe(fn: () => void) {
  listeners.add(fn)
  return () => {
    listeners.delete(fn)
  }
}

export function useSession() {
  return useSyncExternalStore(subscribe, () => current)
}

/** false selama status login masih dicek ke Firebase (saat halaman baru dibuka). */
export function useAuthReady() {
  return useSyncExternalStore(subscribe, () => ready)
}
