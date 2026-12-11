import { useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Header } from './Header'
import { Footer } from './Footer'
import { useKontenSiap } from '../../data/hooks'
import { catatKunjungan } from '../../lib/kunjungan'

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) {
        el.scrollIntoView()
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

/** Siap setelah konten dari database tiba, atau paling lama 6 detik (koneksi lambat / offline). */
function useSiapTampil() {
  const { loaded } = useKontenSiap()
  const [lama, setLama] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setLama(true), 6000)
    return () => clearTimeout(t)
  }, [])
  return loaded || lama
}

export function PublicLayout() {
  const siap = useSiapTampil()
  useEffect(catatKunjungan, [])

  if (!siap) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-page text-body text-fg-secondary" role="status">
        Memuat…
      </div>
    )
  }
  return (
    <div className="flex min-h-dvh flex-col">
      <ScrollToTop />
      <a
        href="#konten"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-fg-on-accent"
      >
        Lewati ke konten
      </a>
      <Header />
      <main id="konten" className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
