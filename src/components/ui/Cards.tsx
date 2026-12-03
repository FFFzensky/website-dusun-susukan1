import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, MessageCircle, TrendingUp } from 'lucide-react'
import { cn } from '../../lib/cn'
import { Badge } from './Badge'
import { Photo } from './PhotoPlaceholder'
import { formatRupiah, waLink } from '../../lib/format'

export const glassCard = 'bg-glass border border-line-glass rounded-xl shadow-panel'

/** Kartu angka kaca. Dipakai di beranda, data penduduk, dan dasbor admin (trend opsional). */
export function StatCard({
  icon,
  value,
  label,
  trend,
  className,
}: {
  icon: ReactNode
  value: ReactNode
  label: string
  trend?: string
  className?: string
}) {
  return (
    <div className={cn(glassCard, 'flex min-w-0 flex-col gap-4 p-4 sm:p-6', className)}>
      <div className="flex size-11 items-center justify-center rounded-md border border-line-glass bg-accent-soft text-icon-brand [&_svg]:size-5">
        {icon}
      </div>
      <div className="flex flex-col gap-1">
        <p className="text-stat text-fg">{value}</p>
        <p className="text-body-sm text-fg-secondary">{label}</p>
      </div>
      {trend && (
        <span className="inline-flex items-center gap-1 text-body-sm font-medium text-fg-brand">
          <TrendingUp className="size-3.5 shrink-0" aria-hidden />
          {trend}
        </span>
      )}
    </div>
  )
}

/** Kartu info: ikon + judul + teks. */
export function InfoCard({
  icon,
  title,
  children,
  className,
}: {
  icon: ReactNode
  title: string
  children: ReactNode
  className?: string
}) {
  return (
    <div className={cn(glassCard, 'flex min-w-0 flex-col gap-4 p-6', className)}>
      <div className="flex size-11 items-center justify-center rounded-md border border-line-glass bg-accent-soft text-icon-brand [&_svg]:size-5">
        {icon}
      </div>
      <div className="flex flex-col gap-2">
        <h3 className="text-h3 text-fg">{title}</h3>
        <div className="text-body-sm text-fg-secondary">{children}</div>
      </div>
    </div>
  )
}

/** Kartu potensi: foto bersudut di dalam kartu kaca, judul, deskripsi, tautan. */
export function PotensiCard({
  title,
  description,
  photo,
  photoLabel,
  to = '/potensi',
  imageHeight = 'h-60',
}: {
  title: string
  description: string
  photo?: string
  photoLabel: string
  to?: string
  imageHeight?: string
}) {
  return (
    <article className={cn(glassCard, 'flex min-w-0 flex-col gap-2 p-2')}>
      <Photo src={photo} label={photoLabel} className={cn('w-full', imageHeight)} />
      <div className="flex flex-col gap-2 p-4">
        <h3 className="text-h3 text-fg">{title}</h3>
        <p className="text-body-sm text-fg-secondary">{description}</p>
        <Link to={to} className="inline-flex items-center gap-1 text-body-sm font-medium text-fg-brand hover:underline">
          Selengkapnya
          <ArrowUpRight className="size-4" aria-hidden />
        </Link>
      </div>
    </article>
  )
}

/** Kartu produk UMKM: foto + label kategori, nama, pemilik, harga, tombol WhatsApp. */
export function ProductCard({
  name,
  category,
  owner,
  rt,
  price,
  priceFrom,
  whatsapp,
  photo,
}: {
  name: string
  category: string
  owner: string
  rt: string
  price: number
  priceFrom?: boolean
  whatsapp?: string
  photo?: string
}) {
  return (
    <article className={cn(glassCard, 'flex min-w-0 flex-col gap-2 p-2')}>
      <div className="relative">
        <Photo src={photo} label={`Foto ${name.toLowerCase()}`} className="h-[220px] w-full" />
        <Badge tone="neutral" className="absolute top-3 left-3">
          {category}
        </Badge>
      </div>
      <div className="flex flex-col gap-1 p-3">
        <h3 className="text-body font-semibold text-fg">{name}</h3>
        <p className="text-body-sm text-fg-secondary">
          {rt} · {owner}
        </p>
        <div className="flex items-center justify-between pt-3">
          <p className="text-h3 text-fg">
            {priceFrom && 'Mulai '}
            {formatRupiah(price)}
          </p>
          {whatsapp && (
            <a
              href={waLink(whatsapp, `Halo, saya ingin memesan ${name}.`)}
              target="_blank"
              rel="noreferrer"
              aria-label={`Pesan ${name} lewat WhatsApp`}
              className="flex size-10 items-center justify-center rounded-full bg-accent text-fg-on-accent transition hover:brightness-110"
            >
              <MessageCircle className="size-[18px]" aria-hidden />
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

/** Kartu berita kegiatan. */
export function NewsCard({
  title,
  excerpt,
  date,
  category,
  photo,
  to,
  imageHeight = 'h-[220px]',
}: {
  title: string
  excerpt: string
  date: string
  category: string
  photo?: string
  to?: string
  imageHeight?: string
}) {
  const body = (
    <>
      <Photo src={photo} label="Foto kegiatan" className={cn('w-full', imageHeight)} />
      <div className="flex flex-col gap-3 p-4">
        <div className="flex flex-wrap items-center gap-3">
          <Badge>{category}</Badge>
          <span className="text-body-sm text-fg-secondary">{date}</span>
        </div>
        <h3 className="text-h3 text-fg">{title}</h3>
        <p className="text-body-sm text-fg-secondary">{excerpt}</p>
      </div>
    </>
  )
  const cls = cn(glassCard, 'flex min-w-0 flex-col gap-2 p-2 transition hover:-translate-y-0.5')
  return to ? (
    <Link to={to} className={cls}>
      {body}
    </Link>
  ) : (
    <article className={cls}>{body}</article>
  )
}

/** Kartu pengurus: foto bulat, nama, jabatan (badge). */
export function PersonCard({ name, role, photo }: { name: string; role: string; photo?: string }) {
  return (
    <div className={cn(glassCard, 'flex min-w-0 flex-col items-center gap-3 p-6 text-center')}>
      <Photo src={photo} rounded="rounded-full" className="size-24" showIcon={false} label={undefined} />
      <p className="text-body font-semibold text-fg">{name}</p>
      <Badge dot={false}>{role}</Badge>
    </div>
  )
}
