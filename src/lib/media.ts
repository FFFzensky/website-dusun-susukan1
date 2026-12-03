import { useEffect, useState } from 'react'
import { addDoc, collection, doc, getDoc, getDocFromCache } from 'firebase/firestore'
import { db, firebaseAktif } from './firebase'

/**
 * Foto yang diunggah admin.
 *
 * Paket gratis Firebase tidak lagi menyertakan Cloud Storage, jadi foto dikecilkan
 * di browser lalu disimpan sebagai dokumen di koleksi `media` (maks. ±1 MB per foto).
 * Field foto di data berisi `media:<id>`; komponen <Photo> mengambil isinya otomatis.
 *
 * Foto statis (mis. '/images/hero.jpg' di folder public) dan URL biasa tetap didukung.
 */

const cache = new Map<string, string>()
const pending = new Map<string, Promise<string>>()

export async function simpanFoto(dataUrl: string): Promise<string> {
  if (!firebaseAktif || !db) return dataUrl // mode demo: simpan apa adanya
  const ref = await addDoc(collection(db, 'media'), { data: dataUrl, dibuat: Date.now() })
  cache.set(ref.id, dataUrl)
  return 'media:' + ref.id
}

function ambil(id: string): Promise<string> {
  if (cache.has(id)) return Promise.resolve(cache.get(id)!)
  if (!pending.has(id)) {
    const ref = doc(db!, 'media', id)
    pending.set(
      id,
      // Isi foto tidak pernah berubah, jadi salinan di browser selalu boleh dipakai.
      getDocFromCache(ref)
        .catch(() => getDoc(ref))
        .then((s) => {
          const data = (s.data()?.data as string | undefined) ?? ''
          cache.set(id, data)
          return data
        })
        .finally(() => pending.delete(id)),
    )
  }
  return pending.get(id)!
}

/** Ubah nilai field foto menjadi URL untuk <img>. `undefined` = masih dimuat, `''` = tidak ada / gagal. */
export function useFotoUrl(src?: string): string | undefined {
  const isMedia = !!src?.startsWith('media:')
  const id = isMedia ? src!.slice(6) : ''
  const [hasil, setHasil] = useState<{ id: string; url: string }>()

  useEffect(() => {
    if (!isMedia || !db) return
    let aktif = true
    ambil(id)
      .catch(() => '')
      .then((url) => aktif && setHasil({ id, url }))
    return () => {
      aktif = false
    }
  }, [src, id, isMedia])

  return isMedia ? (cache.get(id) ?? (hasil?.id === id ? hasil.url : undefined)) : src
}
