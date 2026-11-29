import type { ReactNode } from 'react'
import { usePeta, useSitus } from '../../data/hooks'
import type { Titik } from '../../data/konten'
import { Photo } from './PhotoPlaceholder'

/**
 * Peta dusun. Kalau URL embed Google My Maps sudah diisi (admin → Pengaturan → Peta),
 * tampil iframe peta asli. Kalau belum, tampil pratinjau dengan label-label tempat.
 */
export function MapPreview({
  className,
  places,
  active,
  onSelect,
  label = 'Embed Google My Maps',
  children,
}: {
  className?: string
  places?: Titik[]
  active?: string
  onSelect?: (nama: string) => void
  label?: string
  children?: ReactNode
}) {
  const [peta] = usePeta()
  const [situs] = useSitus()
  const list = places ?? peta.titik.slice(0, 5)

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
    <div className={`relative overflow-hidden ${className ?? ''}`}>
      <Photo label={label} rounded="" className="absolute inset-0 size-full" />
      {list.map((t) => {
        const on = active === t.nama
        return (
          <button
            type="button"
            key={t.nama}
            onClick={() => onSelect?.(t.nama)}
            style={{ left: `${t.x}%`, top: `${t.y}%` }}
            className={
              on
                ? 'absolute inline-flex items-center gap-2 rounded-full border border-line-glass-dark bg-accent px-3 py-1.5 text-body-sm font-medium whitespace-nowrap text-fg-on-accent shadow-panel'
                : 'absolute inline-flex items-center gap-2 rounded-full border border-line bg-glass px-3 py-1 text-body-sm font-medium whitespace-nowrap text-fg shadow-panel'
            }
          >
            <span className={on ? 'size-2.5 rounded-full bg-fg-on-accent' : 'size-2.5 rounded-full bg-accent'} aria-hidden />
            {t.label}
          </button>
        )
      })}
      {children}
    </div>
  )
}
