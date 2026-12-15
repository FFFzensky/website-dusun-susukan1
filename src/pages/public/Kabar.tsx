import { useMemo, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { PageHero } from '../../components/layout/PageHero'
import { Section } from '../../components/layout/Section'
import { SectionHeader } from '../../components/ui/SectionHeader'
import { Badge } from '../../components/ui/Badge'
import { ButtonLink } from '../../components/ui/Button'
import { NewsCard, glassCard } from '../../components/ui/Cards'
import { Photo } from '../../components/ui/PhotoPlaceholder'
import { Tabs } from '../../components/ui/Tabs'
import { useBerita, useKegiatan, useSitus } from '../../data/hooks'
import { cn } from '../../lib/cn'
import { formatTanggal, hariIni } from '../../lib/format'

const PER_PAGE = 6
const BULAN_PANJANG = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember']

export function tanggalPanjang(iso: string) {
  const d = new Date(iso + 'T00:00:00')
  return Number.isNaN(d.getTime()) ? iso : `${d.getDate()} ${BULAN_PANJANG[d.getMonth()]} ${d.getFullYear()}`
}

export function menitBaca(teks: string) {
  return Math.max(1, Math.round(teks.split(/\s+/).length / 200))
}

const filterTabs = ['Semua', 'Kegiatan', 'Kesehatan', 'Pertanian', 'Pengumuman', 'UMKM'] as const

export default function Kabar() {
  const [berita, , loaded] = useBerita()
  const [site] = useSitus()
  const [{ agenda: semuaAgenda, album }] = useKegiatan()
  const agenda = semuaAgenda.filter((a) => a.tanggal >= hariIni()).sort((a, b) => a.tanggal.localeCompare(b.tanggal))
  const [kat, setKat] = useState<string>('Semua')
  const [page, setPage] = useState(1)

  const terbit = useMemo(
    () => berita.filter((b) => b.status === 'Terbit').sort((a, b) => b.tanggal.localeCompare(a.tanggal)),
    [berita],
  )
  const sorotan = terbit.find((b) => b.sorotan) ?? terbit[0]
  const list = terbit.filter((b) => b.id !== sorotan?.id && (kat === 'Semua' || b.kategori === kat))
  const pages = Math.max(1, Math.ceil(list.length / PER_PAGE))
  const shown = list.slice((page - 1) * PER_PAGE, page * PER_PAGE)

  return (
    <>
      <PageHero
        eyebrow="Kabar dusun"
        title="Kabar"
        accent="dusun"
        description={`Cerita kegiatan, agenda, dan momen warga ${site.namaDusun}.`}
      />

      <Section>
        {sorotan && (
          <article className={cn(glassCard, 'flex flex-col gap-6 p-2 lg:flex-row lg:items-center lg:gap-8')}>
            <Photo
              src={sorotan.foto}
              label="Foto kegiatan utama"
              className="h-[260px] w-full md:h-[440px] lg:w-[55%] lg:shrink-0 xl:w-[720px]"
            />
            <div className="flex min-w-0 flex-1 flex-col items-start gap-6 p-4 lg:p-0 lg:pr-8 xl:pr-12">
              <div className="flex flex-wrap items-center gap-3">
                <Badge>Sorotan</Badge>
                <span className="text-body-sm text-fg-secondary">
                  {tanggalPanjang(sorotan.tanggal)} · {menitBaca(sorotan.isi)} menit baca
                </span>
              </div>
              <h2 className="font-display text-[28px] leading-[36px] font-bold tracking-[-0.8px] text-fg md:text-h2">
                {sorotan.judul}
              </h2>
              <p className="text-body md:text-body-lg text-fg-secondary">{sorotan.ringkasan || sorotan.isi.split('\n')[0]}</p>
              <ButtonLink to={`/kabar/${sorotan.id}`} icon={<ArrowUpRight />}>
                Baca selengkapnya
              </ButtonLink>
            </div>
          </article>
        )}

        <div className="mt-12 mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <h2 className="font-display font-bold">
            <span className="text-h2 text-fg">Semua</span>{' '}
            <span className="text-[32px] leading-[40px] tracking-[-0.8px] text-fg-brand md:text-[40px] md:leading-[48px]">
              kabar
            </span>
          </h2>
          <Tabs
            label="Kategori berita"
            items={filterTabs}
            value={kat as (typeof filterTabs)[number]}
            onChange={(v) => {
              setKat(v)
              setPage(1)
            }}
          />
        </div>

        {shown.length === 0 ? (
          <p className="rounded-xl border border-dashed border-line p-10 text-center text-body text-fg-secondary">
            {!loaded ? 'Memuat kabar…' : terbit.length === 0 ? 'Belum ada kabar.' : 'Belum ada kabar lain di kategori ini.'}
          </p>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {shown.map((b) => (
              <NewsCard
                key={b.id}
                to={`/kabar/${b.id}`}
                title={b.judul}
                excerpt={b.ringkasan}
                date={formatTanggal(b.tanggal)}
                category={b.kategori}
                photo={b.foto}
              />
            ))}
          </div>
        )}

        {pages > 1 && (
          <nav className="mt-12 flex justify-center gap-2" aria-label="Halaman">
            {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setPage(n)}
                aria-current={n === page ? 'page' : undefined}
                className={cn(
                  'rounded-full border px-4 py-2 text-body-sm font-medium transition',
                  n === page ? 'border-line bg-glass text-fg shadow-panel' : 'border-transparent text-fg-secondary hover:text-fg',
                )}
              >
                {n}
              </button>
            ))}
          </nav>
        )}
      </Section>

      <Section tone="subtle" id="galeri">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-8">
          <div className="flex flex-col gap-6">
            <SectionHeader eyebrow="Agenda" title="Kegiatan" accent="mendatang" />
            {agenda.length === 0 && <p className="text-body text-fg-secondary">Belum ada kegiatan yang dijadwalkan.</p>}
            {agenda.map((a) => {
              const d = new Date(a.tanggal + 'T00:00:00')
              return (
                <div key={a.judul + a.tanggal} className={cn(glassCard, 'flex items-center gap-4 rounded-lg p-4')}>
                  <div className="flex size-[72px] shrink-0 flex-col items-center justify-center rounded-md bg-accent-soft text-fg-brand">
                    <span className="font-display text-[36px] leading-[36px] font-bold tracking-[-0.72px]">{d.getDate()}</span>
                    <span className="text-caption">{formatTanggal(a.tanggal).split(' ')[1]}</span>
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col gap-1">
                    <p className="text-body font-semibold text-fg">{a.judul}</p>
                    <p className="text-body-sm text-fg-secondary">
                      {[a.jam, a.tempat].filter(Boolean).join(' · ')}
                    </p>
                  </div>
                  <span className="hidden sm:contents">
                    <Badge tone="neutral" dot={false}>
                      {a.kategori}
                    </Badge>
                  </span>
                </div>
              )
            })}
          </div>

          <div className="flex flex-col gap-6">
            <SectionHeader eyebrow="Galeri" title="Album" accent="foto" />
            {album.length === 0 && <p className="text-body text-fg-secondary">Belum ada album foto.</p>}
            <div className="grid grid-cols-2 gap-4">
              {album.map((al) => {
                const inner = (
                  <>
                    {al.sampul ? <Photo src={al.sampul} rounded="" className="absolute inset-0 size-full" /> : null}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent" aria-hidden />
                    <div className="relative flex w-full flex-wrap items-center justify-between gap-2">
                      <span className="text-body font-semibold text-fg-on-dark">{al.judul}</span>
                      {al.jumlah > 0 && (
                        <Badge tone="onDark" dot={false}>
                          {al.jumlah} foto
                        </Badge>
                      )}
                    </div>
                  </>
                )
                const cls =
                  'relative flex h-[180px] items-end overflow-hidden rounded-xl bg-brand-strong p-4 md:h-[220px] dark:border dark:border-line'
                return al.link ? (
                  <a key={al.judul} href={al.link} target="_blank" rel="noreferrer" className={cls}>
                    {inner}
                  </a>
                ) : (
                  <div key={al.judul} className={cls}>
                    {inner}
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </Section>
    </>
  )
}
