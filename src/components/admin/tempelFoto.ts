import { useCallback, useEffect, useRef, type RefObject } from 'react'

/**
 * Tempel gambar (Ctrl+V) ke kotak foto.
 *
 * Satu halaman bisa punya banyak kotak foto, jadi gambar masuk ke kotak yang sedang ditunjuk
 * kursor atau sedang fokus. Kalau tidak ada, dipakai satu-satunya kotak besar yang masih kosong.
 */
type Kotak = { ref: RefObject<HTMLElement | null>; utama: boolean; kosong: boolean; terima: (file: File) => void }

const kotakAktif = new Set<{ current: Kotak }>()

function pilihKotak(): Kotak | undefined {
  const semua = [...kotakAktif].map((k) => k.current)
  const ditunjuk =
    semua.find((k) => k.ref.current?.matches(':hover')) ?? semua.find((k) => k.ref.current?.contains(document.activeElement))
  if (ditunjuk) return ditunjuk
  const kosong = semua.filter((k) => k.utama && k.kosong)
  return kosong.length === 1 ? kosong[0] : undefined
}

function saatTempel(e: ClipboardEvent) {
  const file = [...(e.clipboardData?.files ?? [])].find((f) => f.type.startsWith('image/'))
  if (!file) return
  // Salinan dari Word/Excel berisi teks + gambar: di kolom isian, biarkan teksnya yang ditempel
  const diKolomTeks = e.target instanceof HTMLElement && e.target.matches('input, textarea')
  if (diKolomTeks && e.clipboardData?.getData('text/plain')) return
  const kotak = pilihKotak()
  if (!kotak) return
  e.preventDefault()
  kotak.terima(file)
}

/** Daftarkan satu kotak foto. Pasang `ref` yang dikembalikan di elemen pembungkusnya. */
export function useTempelFoto<T extends HTMLElement>(opsi: { utama: boolean; kosong: boolean; terima: (file: File) => void }) {
  const ref = useRef<T>(null)
  const kotak = useRef<Kotak>({ ref, ...opsi })
  useEffect(() => {
    kotak.current = { ref, ...opsi }
  })
  useEffect(() => {
    const k = kotak
    if (kotakAktif.size === 0) document.addEventListener('paste', saatTempel)
    kotakAktif.add(k)
    return () => {
      kotakAktif.delete(k)
      if (kotakAktif.size === 0) document.removeEventListener('paste', saatTempel)
    }
  }, [])
  return ref
}

export const bisaBacaClipboard = typeof navigator !== 'undefined' && !!navigator.clipboard?.read

/** Untuk tombol "Tempel" (HP tidak punya Ctrl+V). Melempar Error berisi pesan untuk pengguna. */
export function useBacaClipboard() {
  return useCallback(async (): Promise<File> => {
    let isi: ClipboardItems
    try {
      isi = await navigator.clipboard.read()
    } catch {
      throw new Error('Browser tidak mengizinkan akses salinan. Coba tekan Ctrl+V atau pilih file.')
    }
    for (const item of isi) {
      const tipe = item.types.find((t) => t.startsWith('image/'))
      if (tipe) return new File([await item.getType(tipe)], 'tempelan', { type: tipe })
    }
    throw new Error('Belum ada gambar yang disalin. Salin gambarnya dulu, lalu tempel lagi.')
  }, [])
}
