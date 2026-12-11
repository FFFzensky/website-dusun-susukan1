import type { ReactNode } from 'react'

/**
 * Hero halaman dalam (Profil, Data Penduduk, dst): latar hijau daun tua, judul dengan kata kunci
 * bergaris putus-putus (motif garis batas dusun), deskripsi.
 */
export function PageHero({
  title,
  accent,
  description,
  children,
}: {
  title: string
  accent?: string
  description: string
  children?: ReactNode
}) {
  return (
    <section className="bg-brand-strong">
      <div className="container-page flex flex-col items-start gap-5 pt-12 pb-10 lg:pt-16 lg:pb-14">
        <h1 className="font-display text-[36px] leading-[46px] font-bold tracking-[-1px] text-fg-on-dark md:text-[56px] md:leading-[66px] md:tracking-[-1.6px]">
          {title}
          {accent && <span className="garis-batas"> {accent}</span>}
        </h1>
        <p className="max-w-[640px] text-body text-fg-on-dark-muted md:text-body-lg">{description}</p>
        {children}
      </div>
    </section>
  )
}
