import { Link } from 'react-router-dom'
import { cn } from '../../lib/cn'
import { useSitus } from '../../data/hooks'

/** Logo dusun. Default di latar terang, onDark di header/footer gelap. */
export function Logo({ onDark = false, title, className }: { onDark?: boolean; title?: string; className?: string }) {
  const [situs] = useSitus()
  return (
    <Link to="/" className={cn('flex min-w-0 items-center gap-3', className)}>
      <span className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white">
        <img src="/images/logo.png" alt={`Logo ${situs.namaDusun}`} className="size-8 object-cover" />
      </span>
      <span className="flex min-w-0 flex-col whitespace-nowrap">
        <span className={cn('text-h3 truncate max-sm:text-[17px] max-sm:leading-6', onDark ? 'text-fg-on-dark' : 'text-fg')}>
          {title ?? situs.nama}
        </span>
        <span className={cn('text-body-sm truncate', onDark ? 'text-fg-on-dark-muted' : 'text-fg-secondary')}>
          {situs.kelurahan}
        </span>
      </span>
    </Link>
  )
}
