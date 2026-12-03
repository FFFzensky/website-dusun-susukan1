import { useEffect, useState } from 'react'
import { collection, doc, documentId, increment, onSnapshot, query, setDoc, where } from 'firebase/firestore'
import { db } from './firebase'
import { hariIni } from './format'
import { laporError, pesanError } from './store'

/**
 * Statistik pengunjung: satu dokumen `kunjungan/{YYYY-MM-DD}` per hari, isinya hanya jumlah.
 * Satu browser dihitung sekali sehari; tidak ada data pribadi yang disimpan.
 */
const KEY = 'susukan1:kunjungan'

export function catatKunjungan() {
  if (!db) return
  const hari = hariIni()
  try {
    if (localStorage.getItem(KEY) === hari) return
    localStorage.setItem(KEY, hari)
  } catch {
    return // penyimpanan diblokir: tidak bisa tahu sudah dihitung atau belum
  }
  setDoc(doc(db, 'kunjungan', hari), { jumlah: increment(1) }, { merge: true }).catch((e) => console.error('[kunjungan]', e))
}

/** Jumlah pengunjung per hari selama ±12 bulan terakhir. Hanya untuk admin. */
export function useKunjungan() {
  const [data, setData] = useState<Record<string, number>>({})
  useEffect(() => {
    if (!db) return
    const awal = `${Number(hariIni().slice(0, 4)) - 1}${hariIni().slice(4, 8)}01`
    return onSnapshot(
      query(collection(db, 'kunjungan'), where(documentId(), '>=', awal)),
      (snap) => setData(Object.fromEntries(snap.docs.map((d) => [d.id, Number(d.data().jumlah) || 0]))),
      (e) => laporError(pesanError(e)),
    )
  }, [])
  return data
}
