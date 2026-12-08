import type { ReactNode } from 'react'
import { ExternalLink } from 'lucide-react'
import { usePeta, useSitus } from '../../data/hooks'
import { gambarPeta, kategoriTokoh, type Titik } from '../../data/konten'

/** Warna penanda mengikuti Papan Peta Informasi: hijau = fasilitas, oranye = tokoh masyarakat. */
export const warnaPin = (t: Pick<Titik, 'kategori'>) => (t.kategori === kategoriTokoh ? '#e0561b' : '#1d9a34')

/** Rasio gambar peta (lebar / tinggi). */
const RASIO = 1600 / 1608

/** Penanda berbentuk tetes seperti di papan peta, berisi kode (1–10 / A–H). */
export function PinIkon({ t, className }: { t: Pick<Titik, 'kategori' | 'kode'>; className?: string }) {
  const kode = t.kode ?? ''
  return (
    <svg viewBox="0 0 30 40" className={className} aria-hidden>
      <path d="M15 38.5C15 38.5 2 23.5 2 15a13 13 0 1 1 26 0c0 8.5-13 23.5-13 23.5Z" fill={warnaPin(t)} stroke="#fff" strokeWidth="2.5" />
      {kode ? (
        <text x="15" y="15.5" textAnchor="middle" dominantBaseline="central" fill="#fff" fontWeight="700" fontSize={kode.length > 1 ? 11 : 14}>
          {kode}
        </text>
      ) : (
        <circle cx="15" cy="15" r="4.5" fill="#fff" />
      )}
    </svg>
  )
}

function Penanda({ t, on, onSelect }: { t: Titik; on: boolean; onSelect?: (nama: string) => void }) {
  return (
    <div
      className="absolute"
      style={{ left: `${t.x}%`, top: `${t.y}%`, transform: 'translate(-50%, -100%)', zIndex: on ? 30 : 10 }}
    >
      {on && (
        <div
          className={
            'absolute left-1/2 flex w-max max-w-[220px] -translate-x-1/2 flex-col items-center rounded-lg border border-line bg-glass px-3 py-2 text-center text-body-sm shadow-panel ' +
            // Titik dekat tepi atas: label di bawah penanda agar tidak terpotong
            (t.y < 25 ? 'top-full mt-1' : 'bottom-full mb-1')
          }
        >
          <span className="font-medium text-fg">{t.nama}</span>
          {t.keterangan && <span className="text-xs text-fg-secondary">{t.keterangan}</span>}
          {t.gmaps && (
            <a
              href={t.gmaps}
              target="_blank"
              rel="noreferrer"
              className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-fg-brand underline-offset-2 hover:underline"
            >
              Buka di Google Maps <ExternalLink className="size-3" aria-hidden />
            </a>
          )}
        </div>
      )}
      <button
        type="button"
        onClick={() => onSelect?.(t.nama)}
        title={t.keterangan ? `${t.nama} — ${t.keterangan}` : t.nama}
        aria-label={`${t.kode ? t.kode + '. ' : ''}${t.nama}`}
        aria-pressed={on}
        className="block origin-bottom transition-transform hover:scale-110 focus-visible:scale-110"
        style={{ width: on ? 'clamp(26px, 4.4cqw, 52px)' : 'clamp(20px, 3.4cqw, 40px)' }}
      >
        <PinIkon t={t} className="block w-full drop-shadow-[0_2px_3px_rgba(0,0,0,0.45)]" />
      </button>
    </div>
  )
}

/**
 * Peta dusun. Kalau URL embed Google My Maps sudah diisi (admin → Pengaturan → Peta),
 * tampil iframe peta asli. Kalau belum, tampil citra satelit Susukan 1 (dari Papan Peta Informasi)
 * dengan penanda tempat yang bisa diklik.
 */
export function MapPreview({
  className,
  places,
  active,
  onSelect,
  children,
}: {
  className?: string
  places?: Titik[]
  active?: string
  onSelect?: (nama: string) => void
  children?: ReactNode
}) {
  const [peta] = usePeta()
  const [situs] = useSitus()
  const list = places ?? peta.titik

  if (peta.embedUrl) {
    return (
      <iframe
        title={`Peta ${situs.namaDusun}`}
        src={peta.embedUrl}
        className={className}
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
      />
    )
  }
  return (
    <div className={`relative flex items-center justify-center overflow-hidden bg-[#1f2a12] ${className ?? ''}`} style={{ containerType: 'size' }}>
      {/* Kotak seukuran gambar agar posisi penanda (persen) selalu tepat */}
      <div className="relative" style={{ width: `min(100cqw, ${(100 * RASIO).toFixed(2)}cqh)`, aspectRatio: String(RASIO), containerType: 'inline-size' }}>
        <img
          src={gambarPeta}
          alt={`Citra satelit ${situs.namaDusun} dengan batas dusun dan jalan`}
          className="absolute inset-0 size-full select-none"
          loading="lazy"
          draggable={false}
        />
        {list.map((t) => (
          <Penanda key={t.nama} t={t} on={active === t.nama} onSelect={onSelect} />
        ))}
      </div>
      {children}
    </div>
  )
}
