import { useMemo, useState } from 'react'
import { ChevronRight, GraduationCap, Heart, Home, Store, User, type LucideIcon } from 'lucide-react'
import { PageHero } from '../../components/layout/PageHero'
import { Section } from '../../components/layout/Section'
import { Badge } from '../../components/ui/Badge'
import { SearchInput } from '../../components/ui/Form'
import { glassCard } from '../../components/ui/Cards'
import { kategoriPeta } from '../../data/konten'
import { usePeta, useSitus } from '../../data/hooks'
import { cn } from '../../lib/cn'
import { MapPreview } from '../../components/ui/MapPreview'

const iconKategori: Record<string, LucideIcon> = {
  Ibadah: Home,
  Pendidikan: GraduationCap,
  Kesehatan: Heart,
  UMKM: Store,
  Pengurus: User,
  'Fasilitas umum': Home,
}

export default function Peta() {
  const [kat, setKat] = useState('Semua')
  const [q, setQ] = useState('')
  const [peta] = usePeta()
  const [site] = useSitus()
  const [pilih, setActive] = useState<string>()
  const active = pilih ?? peta.titik[0]?.nama

  const places = useMemo(() => {
    const s = q.trim().toLowerCase()
    return peta.titik.filter(
      (t) => (kat === 'Semua' || t.kategori === kat) && (!s || `${t.nama} ${t.kategori} ${t.rt}`.toLowerCase().includes(s)),
    )
  }, [kat, q, peta.titik])

  return (
    <>
      <PageHero
        eyebrow="Peta dusun"
        title="Peta"
        accent="dusun"
        description={`Temukan tempat ibadah, sekolah, posyandu, UMKM, dan rumah pengurus di ${site.namaDusun}.`}
      />
      <Section>
        <div className="flex flex-col gap-6 lg:flex-row">
          <aside className={cn(glassCard, 'flex flex-col gap-4 p-6 lg:w-[400px] lg:shrink-0')}>
            <h2 className="text-h3 text-fg">Tempat penting</h2>
            <SearchInput
              tone="page"
              placeholder="Cari tempat…"
              aria-label="Cari tempat"
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
            <div className="flex flex-wrap gap-2">
              {['Semua', ...kategoriPeta].map((k) => (
                <button key={k} type="button" onClick={() => setKat(k)} aria-pressed={kat === k}>
                  <Badge tone={kat === k ? 'lime' : 'neutral'} dot={kat === k}>
                    {k}
                  </Badge>
                </button>
              ))}
            </div>
            <ul className="flex flex-col gap-1">
              {places.length === 0 && <li className="p-3 text-body-sm text-fg-secondary">Tidak ada tempat yang cocok.</li>}
              {places.map((t) => {
                const Icon = iconKategori[t.kategori] ?? Home
                const on = active === t.nama
                return (
                  <li key={t.nama}>
                    <button
                      type="button"
                      onClick={() => setActive(t.nama)}
                      className={cn(
                        'flex w-full items-center gap-3 rounded-lg border p-3 text-left transition',
                        on ? 'border-line-glass bg-accent-soft' : 'border-transparent hover:bg-subtle',
                      )}
                    >
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-accent-soft text-icon-brand">
                        <Icon className="size-[18px]" aria-hidden />
                      </span>
                      <span className="flex min-w-0 flex-1 flex-col text-body-sm">
                        <span className="truncate font-medium text-fg">{t.nama}</span>
                        <span className="truncate text-fg-secondary">
                          {t.kategori} · {t.rt}
                        </span>
                      </span>
                      {t.gmaps ? (
                        <a
                          href={t.gmaps}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          aria-label={`Buka ${t.nama} di Google Maps`}
                        >
                          <ChevronRight className="size-[18px] text-icon-secondary" />
                        </a>
                      ) : (
                        <ChevronRight className="size-[18px] text-icon-secondary" aria-hidden />
                      )}
                    </button>
                  </li>
                )
              })}
            </ul>
          </aside>

          <MapPreview
            className="h-[480px] w-full flex-1 rounded-xl border border-line-glass bg-brand-strong lg:h-[720px]"
            places={places}
            active={active}
            onSelect={setActive}
            label="Embed Google My Maps di sini"
          >
            <div className="absolute bottom-6 left-6 hidden flex-wrap gap-2 rounded-full border border-line bg-glass p-3 shadow-panel md:flex">
              {kategoriPeta.slice(0, 5).map((k) => (
                <Badge key={k} tone="neutral">
                  {k}
                </Badge>
              ))}
            </div>
          </MapPreview>
        </div>
        <p className="mt-8 text-body-sm text-fg-secondary md:mt-12">
          Tips: buat peta di Google My Maps, tandai setiap tempat sesuai kategori, lalu tempel kode embed-nya di sini.
        </p>
      </Section>
    </>
  )
}
