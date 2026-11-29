import type { ReactNode } from 'react'
import { Badge } from '../ui/Badge'

/** Hero halaman dalam (Profil, Data Penduduk, dst): latar hijau tua, eyebrow, judul + aksen, deskripsi. */
export function PageHero({
  eyebrow,
  title,
  accent,
  description,
  children,
}: {
  eyebrow: string
  title: string
  accent?: string
  description: string
  children?: ReactNode
}) {
  return (
    <section className="bg-brand-strong">
      <div className="container-page flex flex-col items-start gap-6 py-12 lg:py-16">
        <Badge tone="onDark">{eyebrow}</Badge>
        <h1 className="font-display text-[36px] leading-[44px] tracking-[-1px] md:text-[56px] md:leading-[64px] md:tracking-[-1.68px]">
          <span className="font-semibold text-fg-on-dark">{title}</span>
          {accent && <span className="font-bold text-fg-on-brand-muted"> {accent}</span>}
        </h1>
        <p className="max-w-[640px] text-body md:text-body-lg text-fg-on-dark-muted">{description}</p>
        {children}
      </div>
    </section>
  )
}
