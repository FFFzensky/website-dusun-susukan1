import { useEffect, useState } from 'react'
import { Toast } from './Modal'

/** Menampilkan pesan error penyimpanan/pemuatan data dari mana pun (lihat laporError di lib/store). */
export function ErrorToast() {
  const [pesan, setPesan] = useState<string | null>(null)
  useEffect(() => {
    const onErr = (e: Event) => setPesan((e as CustomEvent<string>).detail)
    window.addEventListener('susukan1:error', onErr)
    return () => window.removeEventListener('susukan1:error', onErr)
  }, [])
  return <Toast message={pesan} onDone={() => setPesan(null)} />
}
