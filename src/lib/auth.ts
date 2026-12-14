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
  type User,
} from 'firebase/auth'
import { doc, getDoc, onSnapshot } from 'firebase/firestore'
import { app, db, firebaseAktif, pakaiEmulator } from './firebase'
import { laporError } from './store'

const auth = app ? getAuth(app) : null
if (auth && pakaiEmulator) connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true })

/**
 * Login admin.
 *
 * - Firebase aktif: login pakai Firebase Authentication (email + kata sandi).
 *   Akun hanya dianggap admin kalau ada dokumen `admins/{uid}` yang aktif di Firestore.
 *   Akun dibuat teknisi lewat menu Kelola akun (teknisi pertama: lihat SETUP-FIREBASE.md).
 *   Aturan keamanan Firestore memeriksa hal yang sama, jadi data tidak bisa diubah tanpa izin.
 *   Satu akun boleh masuk di banyak perangkat; perubahan peran/status langsung berlaku di semuanya.
 *
 * - Mode demo: nama pengguna & sandi dari `.env.local` (VITE_ADMIN_USER/VITE_ADMIN_PASS).
 *   Hanya untuk mencoba — BUKAN pengamanan sungguhan.
 */

export type Peran = 'admin' | 'teknisi'
export const labelPeran: Record<Peran, string> = { admin: 'Admin dusun', teknisi: 'Teknisi' }

export type Session = { uid: string; nama: string; email: string; peran: Peran }

type DataAdmin = { nama?: string; peran?: Peran; aktif?: boolean }

function buatSesi(user: User, admin: DataAdmin): Session {
  return {
    uid: user.uid,
    email: user.email ?? '',
    nama: admin.nama || user.email || 'Admin',
    peran: admin.peran === 'teknisi' ? 'teknisi' : 'admin',
  }
}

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
    current = raw ? { ...(JSON.parse(raw) as Session), peran: 'teknisi' } : null
  } catch {
    current = null
  }
} else if (auth) {
  let berhenti: (() => void) | undefined
  onAuthStateChanged(auth, (user) => {
    berhenti?.()
    berhenti = undefined
    if (!user) {
      current = null
      ready = true
      emit()
      return
    }
    const tolak = (pesan: string) => {
      const tadinyaMasuk = current !== null
      current = null
      ready = true
      emit()
      if (tadinyaMasuk) laporError(pesan)
      void signOut(auth!)
    }
    // Dipantau terus: kalau teknisi menonaktifkan akun, semua perangkatnya langsung keluar
    let gagal = 0
    let lepas = () => {}
    let jeda: ReturnType<typeof setTimeout> | undefined
    const pantau = () => {
      lepas = onSnapshot(
        doc(db!, 'admins', user.uid),
        (snap) => {
          if (!snap.exists() && snap.metadata.fromCache) return // belum tersambung: tunggu jawaban server
          const admin = snap.data() as DataAdmin | undefined
          if (!admin || admin.aktif === false) return tolak('Akun ini sudah dinonaktifkan. Hubungi teknisi.')
          if (!snap.metadata.fromCache) gagal = 0
          current = buatSesi(user, admin)
          ready = true
          emit()
        },
        (err) => {
          // Gangguan sesaat bukan tanda akun dicabut: coba lagi dulu sebelum mengeluarkan pengguna
          console.error('[sesi]', err)
          if (++gagal > 3) tolak('Sesi berakhir. Silakan masuk lagi.')
          else jeda = setTimeout(pantau, gagal * 1000)
        },
      )
    }
    berhenti = () => {
      clearTimeout(jeda)
      lepas()
    }
    pantau()
  })
}

/** Kembalikan pesan error (string) kalau gagal, atau null kalau berhasil. */
export async function login(user: string, pass: string, ingat: boolean): Promise<string | null> {
  if (!firebaseAktif || !auth) {
    if (user.trim() !== DEMO_USER || pass !== DEMO_PASS) return 'Nama pengguna atau kata sandi salah.'
    current = { uid: 'demo', email: DEMO_USER, nama: '[Nama Admin]', peran: 'teknisi' }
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
    const admin = (await getDoc(doc(db!, 'admins', cred.user.uid))).data() as DataAdmin | undefined
    if (!admin || admin.aktif === false) {
      await signOut(auth)
      return admin ? 'Akun ini dinonaktifkan. Hubungi teknisi.' : 'Akun ini belum terdaftar sebagai admin dusun.'
    }
    current = buatSesi(cred.user, admin)
    ready = true
    emit()
    return null
  } catch (e) {
    const code = (e as { code?: string }).code ?? ''
    if (code.includes('invalid-credential') || code.includes('wrong-password') || code.includes('user-not-found'))
      return 'Email atau kata sandi salah.'
    if (code.includes('too-many-requests')) return 'Terlalu banyak percobaan. Coba lagi beberapa menit lagi.'
    if (code.includes('network') || code.includes('unavailable')) return 'Tidak tersambung ke internet.'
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
