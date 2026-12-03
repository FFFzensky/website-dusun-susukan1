import { Link } from 'react-router-dom'
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { useSitus } from '../../data/hooks'
import { waLink } from '../../lib/format'
import { Logo } from './Logo'

const TAHUN = new Date().getFullYear()

const socialBtn =
  'flex size-10 items-center justify-center rounded-full border border-line-glass-dark bg-glass-dark text-fg-on-dark transition hover:bg-white/25'

const jelajahi = [
  { label: 'Profil Dusun', to: '/profil' },
  { label: 'Data Penduduk', to: '/data-penduduk' },
  { label: 'Potensi & UMKM', to: '/potensi' },
  { label: 'Peta Dusun', to: '/peta' },
  { label: 'Kabar Dusun', to: '/kabar' },
]

export function Footer() {
  const [site] = useSitus()
  const k = site.kontak
  return (
    <footer className="bg-brand-strong text-fg-on-dark dark:border-t dark:border-line">
      <div className="container-page flex flex-col gap-12 py-12 lg:py-16">
        <div className="grid gap-10 md:grid-cols-3 md:gap-16">
          <div className="flex flex-col gap-6">
            <Logo onDark />
            <p className="text-body-sm text-fg-on-dark-muted">{site.deskripsi}</p>
            <div className="flex gap-2">
              {site.sosial.instagram && (
                <a href={site.sosial.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className={socialBtn}>
                  <img src="/images/icons/instagram.svg" alt="" width={18} height={18} />
                </a>
              )}
              {site.sosial.youtube && (
                <a href={site.sosial.youtube} target="_blank" rel="noreferrer" aria-label="YouTube" className={socialBtn}>
                  <img src="/images/icons/youtube.svg" alt="" width={18} height={18} />
                </a>
              )}
              {k.whatsapp && (
                <a href={waLink(k.whatsapp)} target="_blank" rel="noreferrer" aria-label="WhatsApp" className={socialBtn}>
                  <MessageCircle className="size-[18px]" />
                </a>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <p className="text-caption text-fg-on-dark-muted">Jelajahi</p>
            {jelajahi.map((l) => (
              <Link key={l.to} to={l.to} className="text-body text-fg-on-dark hover:underline">
                {l.label}
              </Link>
            ))}
          </div>

          <div className="flex flex-col gap-3 text-body-sm text-fg-on-dark-muted">
            <p className="text-caption">Kontak</p>
            {k.alamat && (
              <p className="flex items-center gap-2">
                <MapPin className="size-4 shrink-0 text-fg-on-dark" /> {k.alamat}
              </p>
            )}
            {k.telepon && (
              <p className="flex items-center gap-2">
                <Phone className="size-4 shrink-0 text-fg-on-dark" /> {k.telepon}
              </p>
            )}
            {k.email && (
              <a href={`mailto:${k.email}`} className="flex items-center gap-2 hover:underline">
                <Mail className="size-4 shrink-0 text-fg-on-dark" /> {k.email}
              </a>
            )}
            {k.jamLayanan && (
              <p className="flex items-center gap-2">
                <Clock className="size-4 shrink-0 text-fg-on-dark" /> {k.jamLayanan}
              </p>
            )}
            <Link to="/kontak" className="text-fg-on-dark hover:underline">
              Kirim pesan
            </Link>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-line-glass-dark pt-6 text-body-sm text-fg-on-dark-muted md:flex-row md:justify-between">
          <p>
            © {TAHUN} {[site.namaDusun, site.desa].filter(Boolean).join(', ')}
          </p>
          {site.kampusKKN && <p>Dirancang oleh {site.kampusKKN}</p>}
        </div>
      </div>
    </footer>
  )
}
