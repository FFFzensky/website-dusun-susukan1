import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { Badge } from './Badge'

type SectionHeaderProps = {
  eyebrow: string
  title: string
  accent?: string
  description?: ReactNode
  align?: 'left' | 'center'
  surface?: 'light' | 'dark'
  className?: string
}

/** Judul section: eyebrow + judul + kata aksen + deskripsi. */
export function SectionHeader({
  eyebrow,
  title,
  accent,
  description,
  align = 'left',
  surface = 'light',
  className,
}: SectionHeaderProps) {
  const dark = surface === 'dark'
  return (
    <div
      className={cn(
        'flex max-w-[720px] flex-col gap-4',
        align === 'center' ? 'mx-auto items-center text-center' : 'items-start',
        className,
      )}
    >
      <Badge tone={dark ? 'onDark' : 'lime'}>{eyebrow}</Badge>
      <h2
        className={cn(
          'text-[30px] leading-[38px] md:text-h1 font-display font-bold tracking-[-0.8px]',
          dark ? 'text-fg-on-dark' : 'text-fg',
        )}
      >
        {title}
        {accent && (
          <>
            {' '}
            <span className={dark ? 'text-fg-on-brand-muted' : 'text-fg-brand'}>{accent}</span>
          </>
        )}
      </h2>
      {description && (
        <p className={cn('text-body md:text-body-lg', dark ? 'text-fg-on-dark-muted' : 'text-fg-secondary')}>
          {description}
        </p>
      )}
    </div>
  )
}
