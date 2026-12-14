import { deleteApp, initializeApp } from 'firebase/app'
import { connectAuthEmulator, createUserWithEmailAndPassword, deleteUser, inMemoryPersistence, initializeAuth } from 'firebase/auth'
import { doc, setDoc, updateDoc } from 'firebase/firestore'
import { db, konfigurasi, pakaiEmulator } from './firebase'
import type { Peran } from './auth'

/** Isi dokumen `admins/{uid}`. Akun lama hanya punya `nama`: dianggap admin biasa yang aktif. */
export type Akun = { id: string; nama: string; email?: string; peran?: Peran; aktif?: boolean; dibuat?: number }

export const SANDI_MIN = 8

function pesan(e: unknown): string {
  const code = (e as { code?: string })?.code ?? ''
  if (code.includes('email-already-in-use')) return 'Email ini sudah punya akun. Cek daftar akun, mungkin statusnya nonaktif.'
  if (code.includes('invalid-email')) return 'Format email tidak benar.'
  if (code.includes('weak-password') || code.includes('password-does-not-meet')) return 'Kata sandi terlalu lemah. Pakai yang lebih panjang.'
  if (code.includes('permission-denied')) return 'Tidak punya izin. Hanya akun teknisi yang boleh mengelola akun.'
  if (code.includes('operation-not-allowed') || code.includes('admin-restricted'))
    return 'Pembuatan akun dimatikan di Firebase Console (Authentication → Settings → User actions).'
  if (code.includes('network') || code.includes('unavailable')) return 'Tidak tersambung ke internet.'
  return 'Gagal menyimpan akun. Coba lagi.'
}

/**
 * Buat akun login baru. Dikerjakan lewat koneksi Firebase terpisah, karena membuat akun
 * otomatis me-login-kan akun itu; dengan begini teknisi tetap masuk sebagai dirinya sendiri.
 * Mengembalikan pesan error, atau null kalau berhasil.
 */
export async function buatAkun(a: { nama: string; email: string; sandi: string; peran: Peran }): Promise<string | null> {
  if (!db) return 'Tidak tersedia di mode demo.'
  const appKedua = initializeApp(konfigurasi, 'buat-akun-' + Date.now())
  try {
    const auth = initializeAuth(appKedua, { persistence: inMemoryPersistence })
    if (pakaiEmulator) connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true })
    const { user } = await createUserWithEmailAndPassword(auth, a.email.trim(), a.sandi)
    try {
      await setDoc(doc(db, 'admins', user.uid), {
        nama: a.nama.trim(),
        email: user.email ?? a.email.trim(),
        peran: a.peran,
        aktif: true,
        dibuat: Date.now(),
      })
    } catch (e) {
      // Hak akses gagal dicatat: batalkan akun loginnya supaya emailnya bisa dipakai lagi
      await deleteUser(user).catch(() => {})
      throw e
    }
    return null
  } catch (e) {
    console.error(e)
    return pesan(e)
  } finally {
    await deleteApp(appKedua).catch(() => {})
  }
}

/** Ubah nama, peran, atau status akun. Mengembalikan pesan error, atau null kalau berhasil. */
export async function ubahAkun(akun: Akun, ubah: Partial<Pick<Akun, 'nama' | 'peran' | 'aktif'>>): Promise<string | null> {
  if (!db) return 'Tidak tersedia di mode demo.'
  try {
    await updateDoc(doc(db, 'admins', akun.id), {
      nama: (ubah.nama ?? akun.nama).trim(),
      peran: ubah.peran ?? akun.peran ?? 'admin',
      aktif: ubah.aktif ?? akun.aktif ?? true,
    })
    return null
  } catch (e) {
    console.error(e)
    return pesan(e)
  }
}
