import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

type SectionHeaderProps = {
  title: string
  /** Kata kunci yang diberi garis putus-putus (motif garis batas dusun) */
  accent?: string
  description?: ReactNode
  align?: 'left' | 'center'
  surface?: 'light' | 'dark'
  className?: string
}

/** Judul section: judul + kata kunci bergaris putus-putus + deskripsi. */
export function SectionHeader({ title, accent, description, align = 'left', surface = 'light', className }: SectionHeaderProps) {
  const dark = surface === 'dark'
  return (
    <div className={cn('flex max-w-[720px] flex-col gap-3', align === 'center' ? 'mx-auto items-center text-center' : 'items-start', className)}>
      <h2 className={cn('font-display text-[30px] leading-[40px] font-bold tracking-[-0.6px] md:text-h1', dark ? 'text-fg-on-dark' : 'text-fg')}>
        {title}
        {accent && <span className="garis-batas"> {accent}</span>}
      </h2>
      {description && <p className={cn('text-body md:text-body-lg', dark ? 'text-fg-on-dark-muted' : 'text-fg-secondary')}>{description}</p>}
    </div>
  )
}
