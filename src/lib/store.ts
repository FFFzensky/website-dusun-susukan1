import { useCallback, useMemo, useSyncExternalStore } from 'react'
import { addDoc, collection, doc, onSnapshot, query, setDoc, where, writeBatch } from 'firebase/firestore'
import { db, firebaseAktif } from './firebase'
import { sama } from './sama'

/**
 * Lapisan data.
 *
 * - Firebase aktif  → data dibaca/ditulis ke Cloud Firestore secara realtime.
 * - Mode demo       → data disimpan di localStorage browser.
 *
 * Komponen cukup memakai `useCollection` (daftar item ber-`id`) atau `useDocument`
 * (satu dokumen), tanpa peduli backend-nya.
 */

/** Beri tahu UI (Toast global) kalau ada kegagalan simpan/baca. */
export function laporError(pesan: string) {
  window.dispatchEvent(new CustomEvent('susukan1:error', { detail: pesan }))
}

export function pesanError(e: unknown) {
  const code = (e as { code?: string })?.code ?? ''
  if (code === 'penuh') return 'Penyimpanan browser penuh. Pakai foto yang lebih kecil.'
  if (code.includes('permission-denied')) return 'Tidak punya izin. Pastikan Anda login sebagai admin.'
  if (code.includes('unavailable')) return 'Tidak tersambung ke server. Periksa koneksi internet.'
  if (code.includes('invalid-argument') || code.includes('resource-exhausted')) return 'Data terlalu besar untuk disimpan.'
  return 'Gagal menyimpan data. Coba lagi.'
}

/* ------------------------------------------------------------------ */
/* Cache bersama + pelanggan                                           */
/* ------------------------------------------------------------------ */

type Entry = {
  value: unknown
  /** Data sudah ada (boleh dari salinan di browser) — cukup untuk ditampilkan. */
  loaded: boolean
  /** Data sudah dicocokkan dengan server — syarat sebelum boleh diubah admin. */
  segar: boolean
  listeners: Set<() => void>
  unsub?: () => void
}
const entries = new Map<string, Entry>()

function entry(key: string, seed: unknown): Entry {
  let e = entries.get(key)
  if (!e) {
    e = { value: seed, loaded: !firebaseAktif, segar: !firebaseAktif, listeners: new Set() }
    entries.set(key, e)
  }
  return e
}

function emit(e: Entry) {
  e.listeners.forEach((fn) => fn())
}

/** Berhenti mendengarkan; langganan berikutnya mulai dari awal. */
function putus(e: Entry) {
  e.unsub?.()
  e.unsub = undefined
  e.segar = !firebaseAktif
}

function gagalMuat(e: Entry, nama: string, err: unknown) {
  console.error(`[firestore] ${nama}`, err)
  putus(e)
  laporError('Gagal memuat data. Periksa koneksi lalu muat ulang halaman.')
}

/* ------------------------------------------------------------------ */
/* Mode demo (localStorage)                                            */
/* ------------------------------------------------------------------ */

const PREFIX = 'susukan1:'

function lsRead<T>(key: string, seed: T): T {
  try {
    const raw = localStorage.getItem(PREFIX + key)
    if (raw) return JSON.parse(raw) as T
  } catch {
    /* storage diblokir / rusak */
  }
  return seed
}

function lsWrite(key: string, value: unknown) {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value))
  } catch (e) {
    if (e instanceof DOMException && /quota/i.test(e.name + e.message)) {
      throw Object.assign(new Error('Penyimpanan browser penuh.'), { code: 'penuh' })
    }
  }
}

/* ------------------------------------------------------------------ */
/* Koleksi                                                             */
/* ------------------------------------------------------------------ */

type WithId = { id: string }

/** Filter sederhana: hanya dokumen dengan field == nilai (mis. status == 'Terbit'). */
export type Filter = { field: string; equals: string | boolean }

function colKey(name: string, filter?: Filter) {
  // Di mode demo filter diabaikan (halaman sudah menyaring sendiri) supaya cache-nya sama.
  return 'col:' + name + (firebaseAktif && filter ? `?${filter.field}=${filter.equals}` : '')
}

function subscribeCollection(name: string, seed: WithId[], filter?: Filter) {
  const key = colKey(name, filter)
  const e = entry(key, firebaseAktif ? [] : lsRead(name, seed))
  return (fn: () => void) => {
    e.listeners.add(fn)
    if (firebaseAktif && db && !e.unsub) {
      const ref = filter ? query(collection(db, name), where(filter.field, '==', filter.equals)) : collection(db, name)
      e.unsub = onSnapshot(
        ref,
        { includeMetadataChanges: true },
        (snap) => {
          if (snap.empty && snap.metadata.fromCache) return // offline & belum ada salinan: isinya belum diketahui
          e.value = snap.docs.map((d) => ({ ...(d.data() as object), id: d.id }))
          e.loaded = true
          e.segar ||= !snap.metadata.fromCache
          emit(e)
        },
        (err) => gagalMuat(e, name, err),
      )
    }
    return () => {
      e.listeners.delete(fn)
      if (e.listeners.size === 0) putus(e)
    }
  }
}

/** Hapus field `undefined` (Firestore menolaknya). */
function bersih<T>(v: T): T {
  return JSON.parse(JSON.stringify(v)) as T
}

/** Kirim hanya item yang berubah, sekaligus dalam satu transaksi (semua berhasil atau semua batal). */
async function simpanKoleksi(name: string, prev: WithId[], next: WithId[]) {
  if (!db) return
  const lama = new Map(prev.map((x) => [x.id, x]))
  const baru = new Set(next.map((x) => x.id))
  const batch = writeBatch(db)
  for (const item of next) {
    if (!sama(lama.get(item.id), item)) {
      const { id, ...data } = item
      batch.set(doc(db, name, id), bersih(data))
    }
  }
  for (const id of lama.keys()) if (!baru.has(id)) batch.delete(doc(db, name, id))
  await batch.commit()
}

export function useCollection<T extends WithId>(name: string, seed: T[], filter?: Filter) {
  const key = colKey(name, filter)
  const field = filter?.field
  const equals = filter?.equals
  const subscribe = useMemo(
    () => subscribeCollection(name, seed, field !== undefined && equals !== undefined ? { field, equals } : undefined),
    [name, seed, field, equals],
  )
  const value = useSyncExternalStore(subscribe, () => entry(key, seed).value as T[])
  const loaded = useSyncExternalStore(subscribe, () => entry(key, seed).loaded)
  const segar = useSyncExternalStore(subscribe, () => entry(key, seed).segar)

  /** Hasilnya `true` kalau benar-benar tersimpan. Kalau gagal, pesannya sudah ditampilkan. */
  const set = useCallback(
    async (next: T[] | ((prev: T[]) => T[])): Promise<boolean> => {
      const e = entry(key, seed)
      const prev = e.value as T[]
      const val = typeof next === 'function' ? next(prev) : next
      e.value = val // tampilkan langsung (optimistis); snapshot server akan menyusul
      emit(e)
      try {
        if (firebaseAktif) await simpanKoleksi(name, prev, val)
        else lsWrite(name, val)
        return true
      } catch (err) {
        console.error(err)
        e.value = prev
        emit(e)
        laporError(pesanError(err))
        return false
      }
    },
    [key, name, seed],
  )
  return [value, set, loaded, segar] as const
}

/** Tambah satu item ke koleksi tanpa membaca isinya (untuk form publik: saran, pendaftaran). */
export async function tambahItem<T extends object>(name: string, item: T) {
  if (!firebaseAktif || !db) {
    const prev = lsRead<(T & WithId)[]>(name, [])
    const val = [{ ...item, id: newId() }, ...prev]
    lsWrite(name, val)
    const e = entries.get('col:' + name)
    if (e) {
      e.value = val
      emit(e)
    }
    return
  }
  await addDoc(collection(db, name), bersih({ ...item, dibuat: Date.now() }))
}

/* ------------------------------------------------------------------ */
/* Dokumen tunggal                                                     */
/* ------------------------------------------------------------------ */

function subscribeDocument(path: string, seed: unknown) {
  const key = 'doc:' + path
  const e = entry(key, firebaseAktif ? seed : lsRead(path, seed))
  return (fn: () => void) => {
    e.listeners.add(fn)
    if (firebaseAktif && db && !e.unsub) {
      const [col, id] = path.split('/')
      e.unsub = onSnapshot(
        doc(db, col, id),
        { includeMetadataChanges: true },
        (snap) => {
          if (!snap.exists() && snap.metadata.fromCache) return // offline & belum ada salinan: isinya belum diketahui
          // Digabung dengan nilai awal agar field baru tetap ada
          e.value = snap.exists() ? { ...(seed as object), ...(snap.data() as object) } : seed
          e.loaded = true
          e.segar ||= !snap.metadata.fromCache
          emit(e)
        },
        (err) => gagalMuat(e, path, err),
      )
    }
    return () => {
      e.listeners.delete(fn)
      if (e.listeners.size === 0) putus(e)
    }
  }
}

export function useDocument<T>(path: string, seed: T) {
  const key = 'doc:' + path
  const subscribe = useMemo(() => subscribeDocument(path, seed), [path, seed])
  const value = useSyncExternalStore(subscribe, () => entry(key, seed).value as T)
  const loaded = useSyncExternalStore(subscribe, () => entry(key, seed).loaded)
  const segar = useSyncExternalStore(subscribe, () => entry(key, seed).segar)

  const set = useCallback(
    async (next: T | ((prev: T) => T)) => {
      const e = entry(key, seed)
      const prev = e.value as T
      const val = typeof next === 'function' ? (next as (p: T) => T)(prev) : next
      e.value = val
      emit(e)
      const [col, id] = path.split('/')
      try {
        if (db) await setDoc(doc(db, col, id), bersih(val as object))
        else lsWrite(path, val)
      } catch (err) {
        console.error(err)
        e.value = prev
        emit(e)
        laporError(pesanError(err))
        throw err
      }
    },
    [key, path, seed],
  )
  return [value, set, loaded, segar] as const
}

/* ------------------------------------------------------------------ */
/* Lain-lain                                                           */
/* ------------------------------------------------------------------ */

/** Kosongkan data demo (localStorage) untuk satu kunci. */
export function resetStored(key: string) {
  try {
    localStorage.removeItem(PREFIX + key)
  } catch {
    /* ignore */
  }
  for (const k of ['col:' + key, 'doc:' + key]) {
    const e = entries.get(k)
    if (e) {
      entries.delete(k)
      emit(e)
    }
  }
}

export const newId = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4)
