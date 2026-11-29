import { useCallback, useMemo, useSyncExternalStore } from 'react'
import { addDoc, collection, deleteDoc, doc, onSnapshot, query, setDoc, where, writeBatch } from 'firebase/firestore'
import { db, firebaseAktif } from './firebase'

/**
 * Lapisan data.
 *
 * - Firebase aktif  → data dibaca/ditulis ke Cloud Firestore secara realtime.
 * - Mode demo       → data disimpan di localStorage browser.
 *
 * Komponen cukup memakai `useCollection` (daftar item ber-`id`) atau `useDocument`
 * (satu dokumen), tanpa peduli backend-nya.
 */

export class StorageFullError extends Error {}

/** Beri tahu UI (Toast global) kalau ada kegagalan simpan/baca. */
export function laporError(pesan: string) {
  window.dispatchEvent(new CustomEvent('susukan1:error', { detail: pesan }))
}

function pesanError(e: unknown) {
  const code = (e as { code?: string })?.code ?? ''
  if (code.includes('permission-denied')) return 'Tidak punya izin. Pastikan Anda login sebagai admin.'
  if (code.includes('unavailable')) return 'Tidak tersambung ke server. Periksa koneksi internet.'
  if (code.includes('invalid-argument') || code.includes('resource-exhausted')) return 'Data terlalu besar untuk disimpan.'
  return 'Gagal menyimpan data. Coba lagi.'
}

/* ------------------------------------------------------------------ */
/* Cache bersama + pelanggan                                           */
/* ------------------------------------------------------------------ */

type Entry = { value: unknown; loaded: boolean; listeners: Set<() => void>; unsub?: () => void }
const entries = new Map<string, Entry>()

function entry(key: string, seed: unknown): Entry {
  let e = entries.get(key)
  if (!e) {
    e = { value: seed, loaded: false, listeners: new Set() }
    entries.set(key, e)
  }
  return e
}

function emit(e: Entry) {
  e.listeners.forEach((fn) => fn())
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
      throw new StorageFullError('Penyimpanan browser penuh.')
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
  if (!firebaseAktif) e.loaded = true
  return (fn: () => void) => {
    e.listeners.add(fn)
    if (firebaseAktif && db && !e.unsub) {
      const ref = filter ? query(collection(db, name), where(filter.field, '==', filter.equals)) : collection(db, name)
      e.unsub = onSnapshot(
        ref,
        (snap) => {
          e.value = snap.docs.map((d) => ({ ...(d.data() as object), id: d.id }))
          e.loaded = true
          emit(e)
        },
        (err) => {
          console.error(`[firestore] ${name}`, err)
          e.loaded = true
          emit(e)
        },
      )
    }
    return () => {
      e.listeners.delete(fn)
      if (e.listeners.size === 0 && e.unsub) {
        e.unsub()
        e.unsub = undefined
      }
    }
  }
}

/** Hapus field `undefined` (Firestore menolaknya). */
function bersih<T>(v: T): T {
  return JSON.parse(JSON.stringify(v)) as T
}

async function simpanKoleksi(name: string, prev: WithId[], next: WithId[]) {
  if (!db) return
  const lama = new Map(prev.map((x) => [x.id, JSON.stringify(x)]))
  const baru = new Set(next.map((x) => x.id))
  const tugas: Promise<unknown>[] = []
  for (const item of next) {
    if (lama.get(item.id) !== JSON.stringify(item)) {
      const { id, ...data } = item
      tugas.push(setDoc(doc(db, name, id), bersih(data)))
    }
  }
  for (const id of lama.keys()) if (!baru.has(id)) tugas.push(deleteDoc(doc(db, name, id)))
  await Promise.all(tugas)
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

  const set = useCallback(
    (next: T[] | ((prev: T[]) => T[])) => {
      const e = entry(key, seed)
      const prev = e.value as T[]
      const val = typeof next === 'function' ? next(prev) : next
      if (!firebaseAktif) {
        lsWrite(name, val) // bisa melempar StorageFullError
        e.value = val
        emit(e)
        return
      }
      e.value = val // tampilkan langsung (optimistis); snapshot server akan menyusul
      emit(e)
      simpanKoleksi(name, prev, val).catch((err) => {
        console.error(err)
        e.value = prev
        emit(e)
        laporError(pesanError(err))
      })
    },
    [key, name, seed],
  )
  return [value, set, loaded] as const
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
  await addDoc(collection(db, name), bersih(item))
}

/* ------------------------------------------------------------------ */
/* Dokumen tunggal                                                     */
/* ------------------------------------------------------------------ */

function subscribeDocument(path: string, seed: unknown) {
  const key = 'doc:' + path
  const e = entry(key, firebaseAktif ? seed : lsRead(path, seed))
  if (!firebaseAktif) e.loaded = true
  return (fn: () => void) => {
    e.listeners.add(fn)
    if (firebaseAktif && db && !e.unsub) {
      const [col, id] = path.split('/')
      e.unsub = onSnapshot(
        doc(db, col, id),
        (snap) => {
          // Dokumen belum pernah dibuat → pakai data contoh, digabung agar field baru tetap ada
          e.value = snap.exists() ? { ...(seed as object), ...(snap.data() as object) } : seed
          e.loaded = true
          emit(e)
        },
        (err) => {
          console.error(`[firestore] ${path}`, err)
          e.loaded = true
          emit(e)
        },
      )
    }
    return () => {
      e.listeners.delete(fn)
      if (e.listeners.size === 0 && e.unsub) {
        e.unsub()
        e.unsub = undefined
      }
    }
  }
}

export function useDocument<T>(path: string, seed: T) {
  const key = 'doc:' + path
  const subscribe = useMemo(() => subscribeDocument(path, seed), [path, seed])
  const value = useSyncExternalStore(subscribe, () => entry(key, seed).value as T)
  const loaded = useSyncExternalStore(subscribe, () => entry(key, seed).loaded)

  const set = useCallback(
    async (next: T | ((prev: T) => T)) => {
      const e = entry(key, seed)
      const prev = e.value as T
      const val = typeof next === 'function' ? (next as (p: T) => T)(prev) : next
      if (!firebaseAktif || !db) {
        lsWrite(path, val)
        e.value = val
        emit(e)
        return
      }
      e.value = val
      emit(e)
      const [col, id] = path.split('/')
      try {
        await setDoc(doc(db, col, id), bersih(val as object))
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
  return [value, set, loaded] as const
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

/** Isi Firestore dengan data contoh (dipakai sekali saat database masih kosong). */
export async function isiDataContoh(koleksi: Record<string, WithId[]>, dokumen: Record<string, object>) {
  if (!db) return
  let batch = writeBatch(db)
  let n = 0
  const commitJikaPenuh = async () => {
    if (++n >= 400) {
      await batch.commit()
      batch = writeBatch(db!)
      n = 0
    }
  }
  for (const [name, items] of Object.entries(koleksi)) {
    for (const { id, ...data } of items) {
      batch.set(doc(db, name, id), bersih(data))
      await commitJikaPenuh()
    }
  }
  for (const [path, data] of Object.entries(dokumen)) {
    const [col, id] = path.split('/')
    batch.set(doc(db, col, id), bersih(data))
    await commitJikaPenuh()
  }
  await batch.commit()
}

export const newId = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4)
