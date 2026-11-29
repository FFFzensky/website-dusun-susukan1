import { useCallback, useSyncExternalStore } from 'react'

/**
 * Penyimpanan data sederhana berbasis localStorage.
 *
 * Website ini belum punya backend, jadi perubahan dari halaman admin
 * disimpan di browser yang dipakai admin. Untuk produksi, ganti fungsi
 * `read`/`write` di bawah dengan panggilan API (mis. Supabase/Firebase/Laravel)
 * tanpa perlu mengubah komponen halaman.
 */

const PREFIX = 'susukan1:'
const listeners = new Map<string, Set<() => void>>()
const cache = new Map<string, unknown>()

function read<T>(key: string, seed: T): T {
  if (cache.has(key)) return cache.get(key) as T
  let value = seed
  try {
    const raw = localStorage.getItem(PREFIX + key)
    if (raw) value = JSON.parse(raw) as T
  } catch {
    /* storage blocked / rusak: pakai seed */
  }
  cache.set(key, value)
  return value
}

export class StorageFullError extends Error {}

function write<T>(key: string, value: T) {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value))
  } catch (e) {
    // Kuota penuh (biasanya karena foto terlalu banyak/besar): batalkan perubahan.
    if (e instanceof DOMException && /quota/i.test(e.name + e.message)) {
      throw new StorageFullError('Penyimpanan browser penuh.')
    }
    /* storage diblokir (mode privat): tetap simpan di memori */
  }
  cache.set(key, value)
  listeners.get(key)?.forEach((fn) => fn())
}

export function useStored<T>(key: string, seed: T): [T, (next: T | ((prev: T) => T)) => void] {
  const subscribe = useCallback(
    (fn: () => void) => {
      if (!listeners.has(key)) listeners.set(key, new Set())
      listeners.get(key)!.add(fn)
      return () => listeners.get(key)!.delete(fn)
    },
    [key],
  )
  const value = useSyncExternalStore(subscribe, () => read(key, seed))
  const set = useCallback(
    (next: T | ((prev: T) => T)) => {
      const prev = read(key, seed)
      write(key, typeof next === 'function' ? (next as (p: T) => T)(prev) : next)
    },
    [key, seed],
  )
  return [value, set]
}

export function resetStored(key: string) {
  cache.delete(key)
  try {
    localStorage.removeItem(PREFIX + key)
  } catch {
    /* ignore */
  }
  listeners.get(key)?.forEach((fn) => fn())
}

export const newId = () => Math.random().toString(36).slice(2, 10)
