import { useSyncExternalStore } from 'react'

/**
 * Login admin SEDERHANA (hanya di sisi browser).
 *
 * PENTING: ini cuma "pintu" agar halaman admin tidak terbuka sembarangan saat demo.
 * Karena website ini belum punya backend, nama pengguna & sandi di bawah ikut terkirim
 * ke browser dan BUKAN pengamanan sungguhan. Sebelum dipakai untuk data asli,
 * sambungkan ke backend (Supabase/Firebase/Laravel) yang memeriksa login di server.
 *
 * Atur lewat file `.env.local`:
 *   VITE_ADMIN_USER=admin.susukan1
 *   VITE_ADMIN_PASS=ganti-sandi-ini
 */
const USER = import.meta.env.VITE_ADMIN_USER || 'admin.susukan1'
const PASS = import.meta.env.VITE_ADMIN_PASS || 'susukan1'

const KEY = 'susukan1:session'
const listeners = new Set<() => void>()

type Session = { user: string; nama: string }

function read(): Session | null {
  try {
    const raw = sessionStorage.getItem(KEY) ?? localStorage.getItem(KEY)
    return raw ? (JSON.parse(raw) as Session) : null
  } catch {
    return null
  }
}

let current = read()

export function login(user: string, pass: string, ingat: boolean): boolean {
  if (user.trim() !== USER || pass !== PASS) return false
  current = { user: USER, nama: '[Nama Admin]' }
  try {
    ;(ingat ? localStorage : sessionStorage).setItem(KEY, JSON.stringify(current))
  } catch {
    /* storage blocked: sesi hanya di memori */
  }
  listeners.forEach((l) => l())
  return true
}

export function logout() {
  current = null
  try {
    sessionStorage.removeItem(KEY)
    localStorage.removeItem(KEY)
  } catch {
    /* ignore */
  }
  listeners.forEach((l) => l())
}

export function useSession() {
  return useSyncExternalStore(
    (fn) => {
      listeners.add(fn)
      return () => listeners.delete(fn)
    },
    () => current,
  )
}
