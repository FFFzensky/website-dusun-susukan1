import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

export type BadgeTone = 'lime' | 'neutral' | 'onDark' | 'danger'

const toneClass: Record<BadgeTone, { box: string; dot: string }> = {
  lime: { box: 'bg-accent-soft text-fg-accent', dot: 'bg-fg-accent' },
  neutral: { box: 'bg-subtle text-fg-secondary', dot: 'bg-fg-secondary' },
  onDark: { box: 'bg-glass-dark border border-line-glass-dark text-fg-on-dark', dot: 'bg-fg-on-dark' },
  danger: { box: 'bg-danger-soft text-fg-danger', dot: 'bg-fg-danger' },
}

type BadgeProps = {
  children: ReactNode
  tone?: BadgeTone
  dot?: boolean
  className?: string
}

/** Label kecil: kategori atau status (Terbit/Draf). Titik hanya untuk menandai status yang nyata. */
export function Badge({ children, tone = 'lime', dot = false, className }: BadgeProps) {
  const t = toneClass[tone]
  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center gap-1.5 rounded-[6px] px-2.5 py-1 text-caption whitespace-nowrap',
        t.box,
        className,
      )}
    >
      {dot && <span className={cn('size-1.5 rounded-full', t.dot)} aria-hidden />}
      {children}
    </span>
  )
}
