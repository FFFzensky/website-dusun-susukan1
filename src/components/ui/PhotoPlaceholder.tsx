import { Image as ImageIcon } from 'lucide-react'
import { cn } from '../../lib/cn'

type PhotoProps = {
  /** Path foto asli (mis. "/images/kepala-dusun.jpg"). Kosongkan untuk menampilkan placeholder. */
  src?: string
  /** Label placeholder, mis. "Foto Kepala Dusun". Juga dipakai sebagai alt text. */
  label?: string
  className?: string
  rounded?: string
  showIcon?: boolean
}

/**
 * Tempat foto. Selama `src` kosong, tampil kotak krem bertuliskan label
 * supaya jelas foto apa yang perlu diisi nanti.
 */
export function Photo({ src, label, className, rounded = 'rounded-lg', showIcon = true }: PhotoProps) {
  if (src) {
    return <img src={src} alt={label ?? ''} className={cn('object-cover', rounded, className)} loading="lazy" />
  }
  return (
    <div
      role="img"
      aria-label={label ? `${label} (belum ada foto)` : 'Foto belum tersedia'}
      className={cn(
        'flex flex-col items-center justify-center gap-2 overflow-hidden bg-muted px-4 text-center dark:border dark:border-line',
        rounded,
        className,
      )}
    >
      {showIcon && <ImageIcon className="size-7 text-icon-secondary opacity-80" strokeWidth={1.75} aria-hidden />}
      {label && <span className="text-caption text-fg-secondary">{label}</span>}
    </div>
  )
}
