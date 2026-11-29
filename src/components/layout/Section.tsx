import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

type Tone = 'page' | 'subtle' | 'brand'

const toneClass: Record<Tone, string> = {
  page: 'bg-page',
  subtle: 'bg-subtle',
  brand: 'bg-brand-strong',
}

/** Pembungkus section dengan padding vertikal standar desain (96px desktop). */
export function Section({
  tone = 'page',
  className,
  inner,
  children,
  id,
}: {
  tone?: Tone
  className?: string
  inner?: string
  children: ReactNode
  id?: string
}) {
  return (
    <section id={id} className={cn(toneClass[tone], className)}>
      <div className={cn('container-page py-14 lg:py-24', inner)}>{children}</div>
    </section>
  )
}

/** Baris judul section + tombol di kanan. */
export function HeaderRow({ children, action }: { children: ReactNode; action?: ReactNode }) {
  return (
    <div className="mb-8 flex flex-col gap-6 md:mb-12 md:flex-row md:items-end md:justify-between">
      {children}
      {action}
    </div>
  )
}
