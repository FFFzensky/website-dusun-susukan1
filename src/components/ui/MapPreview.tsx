import type { CSSProperties, ReactNode } from 'react'
import { AdvancedMarker } from '@vis.gl/react-google-maps'
import { ExternalLink, Store } from 'lucide-react'
import { usePeta, useSitus } from '../../data/hooks'
import { gambarPeta, kategoriTokoh, kategoriUmkm, rasioPeta as RASIO, type Titik } from '../../data/konten'
import { keGambar } from '../../lib/geo'
import { googleMapsAktif } from '../map/config'
import { GarisBatas, PasPadaBatas, PetaSatelit } from '../map/GoogleDasar'

/** Warna penanda mengikuti Papan Peta Informasi: hijau = fasilitas, oranye = tokoh masyarakat; biru = UMKM. */
export const warnaPin = (t: Pick<Titik, 'kategori'>) =>
  t.kategori === kategoriTokoh ? '#e0561b' : t.kategori === kategoriUmkm ? '#2563eb' : '#1d9a34'

/** Penanda berbentuk tetes seperti di papan peta, berisi kode (1–10 / A–H). */
export function PinIkon({ t, className, style }: { t: Pick<Titik, 'kategori' | 'kode'>; className?: string; style?: CSSProperties }) {
  const kode = t.kode ?? ''
  return (
    <svg viewBox="0 0 30 40" className={className} style={style} aria-hidden>
      <path d="M15 38.5C15 38.5 2 23.5 2 15a13 13 0 1 1 26 0c0 8.5-13 23.5-13 23.5Z" fill={warnaPin(t)} stroke="#fff" strokeWidth="2.5" />
      {kode ? (
        <text x="15" y="15.5" textAnchor="middle" dominantBaseline="central" fill="#fff" fontWeight="700" fontSize={kode.length > 1 ? 11 : 14}>
          {kode}
        </text>
      ) : t.kategori === kategoriUmkm ? (
        <Store x={8} y={8} width={14} height={14} color="#fff" strokeWidth={2.5} />
      ) : (
        <circle cx="15" cy="15" r="4.5" fill="#fff" />
      )}
    </svg>
  )
}

/** Label nama tempat yang muncul di atas / bawah penanda yang dipilih. */
function Label({ t, bawah }: { t: Titik; bawah?: boolean }) {
  return (
    <div
      className={
        'absolute left-1/2 flex w-max max-w-[220px] -translate-x-1/2 flex-col items-center rounded-lg border border-line bg-glass px-3 py-2 text-center text-body-sm shadow-panel ' +
        (bawah ? 'top-full mt-1' : 'bottom-full mb-1')
      }
    >
      <span className="font-medium text-fg">{t.nama}</span>
      {t.keterangan && <span className="text-xs text-fg-secondary">{t.keterangan}</span>}
      {t.gmaps && (
        <a
          href={t.gmaps}
          target="_blank"
          rel="noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-fg-brand underline-offset-2 hover:underline"
        >
          Buka di Google Maps <ExternalLink className="size-3" aria-hidden />
        </a>
      )}
    </div>
  )
}

type PropsPeta = {
  className?: string
  places?: Titik[]
  active?: string
  onSelect?: (nama: string) => void
  /** Hiasan di atas peta, mis. keterangan warna */
  children?: ReactNode
}

/**
 * Peta dusun. Dengan Google Maps API key: peta Google satelit asli + penanda & garis batas.
 * Tanpa key: gambar satelit dari Papan Peta Informasi dengan penanda yang bisa diklik.
 */
export function MapPreview(props: PropsPeta) {
  return googleMapsAktif ? <PetaDusunGoogle {...props} /> : <PetaDusunGambar {...props} />
}

function PetaDusunGoogle({ className, places, active, onSelect, children }: PropsPeta) {
  const [peta] = usePeta()
  const list = places ?? peta.titik
  return (
    <div className={`relative overflow-hidden bg-[#1f2a12] ${className ?? ''}`}>
      <PetaSatelit batas={peta.batas} gestureHandling="cooperative" className="absolute inset-0" clickableIcons={false}>
        <PasPadaBatas batas={peta.batas} />
        <GarisBatas batas={peta.batas} />
        {list.map((t) => {
          const on = active === t.nama
          return (
            <AdvancedMarker
              key={t.kategori + t.nama}
              position={{ lat: t.lat, lng: t.lng }}
              zIndex={on ? 1000 : undefined}
              title={t.keterangan ? `${t.nama} (${t.keterangan})` : t.nama}
              onClick={() => onSelect?.(t.nama)}
            >
              <div className="relative">
                {on && <Label t={t} />}
                <PinIkon t={t} className="block drop-shadow-[0_2px_3px_rgba(0,0,0,0.45)]" style={{ width: on ? 40 : 30 }} />
              </div>
            </AdvancedMarker>
          )
        })}
      </PetaSatelit>
      {children}
    </div>
  )
}

function PetaDusunGambar({ className, places, active, onSelect, children }: PropsPeta) {
  const [peta] = usePeta()
  const [situs] = useSitus()
  const list = (places ?? peta.titik)
    .map((t) => ({ t, ...keGambar(t) }))
    .filter(({ x, y }) => x >= 0 && x <= 100 && y >= 0 && y <= 100)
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
        {list.map(({ t, x, y }) => {
          const on = active === t.nama
          return (
            <div
              key={t.kategori + t.nama}
              className="absolute"
              style={{ left: `${x}%`, top: `${y}%`, transform: 'translate(-50%, -100%)', zIndex: on ? 30 : 10 }}
            >
              {on && <Label t={t} bawah={y < 25} />}
              <button
                type="button"
                onClick={() => onSelect?.(t.nama)}
                title={t.keterangan ? `${t.nama} (${t.keterangan})` : t.nama}
                aria-label={`${t.kode ? t.kode + '. ' : ''}${t.nama}`}
                aria-pressed={on}
                className="block origin-bottom transition-transform hover:scale-110 focus-visible:scale-110"
                style={{ width: on ? 'clamp(26px, 4.4cqw, 52px)' : 'clamp(20px, 3.4cqw, 40px)' }}
              >
                <PinIkon t={t} className="block w-full drop-shadow-[0_2px_3px_rgba(0,0,0,0.45)]" />
              </button>
            </div>
          )
        })}
      </div>
      {children}
    </div>
  )
}
