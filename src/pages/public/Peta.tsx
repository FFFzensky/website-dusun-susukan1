import { useMemo, useState } from 'react'
import { ExternalLink, GraduationCap, Heart, Home, Landmark, MapPin, Store, User, type LucideIcon } from 'lucide-react'
import { PageHero } from '../../components/layout/PageHero'
import { Section } from '../../components/layout/Section'
import { Badge } from '../../components/ui/Badge'
import { SearchInput } from '../../components/ui/Form'
import { glassCard } from '../../components/ui/Cards'
import { kategoriPeta } from '../../data/konten'
import { usePeta, useProduk, useSitus } from '../../data/hooks'
import { cn } from '../../lib/cn'
import { MapPreview, PinIkon, warnaPin } from '../../components/ui/MapPreview'
import { Photo } from '../../components/ui/PhotoPlaceholder'

const iconKategori: Record<string, LucideIcon> = {
  'Tempat ibadah': Home,
  Sekolah: GraduationCap,
  'Tempat sejarah': Landmark,
  'Fasilitas umum': MapPin,
  'Tokoh masyarakat': User,
  Kesehatan: Heart,
  UMKM: Store,
}

export default function Peta() {
  const [kat, setKat] = useState('Semua')
  const [q, setQ] = useState('')
  const [peta] = usePeta()
  const [site] = useSitus()
  const [pilih, setActive] = useState<string>()
  const active = pilih ?? peta.titik[0]?.nama

  // UMKM diambil dari data UMKM (admin → UMKM): hanya nama toko & link Google Maps, tanpa penanda di gambar peta
  const [produk] = useProduk()
  const umkm = useMemo(() => produk.filter((p) => p.aktif && p.nama), [produk])

  const s = q.trim().toLowerCase()
  const places = useMemo(
    () =>
      peta.titik.filter(
        (t) => (kat === 'Semua' || t.kategori === kat) && (!s || `${t.kode ?? ''} ${t.nama} ${t.kategori} ${t.keterangan ?? ''}`.toLowerCase().includes(s)),
      ),
    [kat, s, peta.titik],
  )
  const umkmCocok = kat === 'Semua' || kat === 'UMKM' ? umkm.filter((p) => !s || `${p.nama} umkm`.toLowerCase().includes(s)) : []
  // Hanya kategori yang ada isinya yang dijadikan filter
  const kategoriAda = [...kategoriPeta.filter((k) => peta.titik.some((t) => t.kategori === k)), ...(umkm.length > 0 ? ['UMKM'] : [])]

  return (
    <>
      <PageHero
        eyebrow="Peta dusun"
        title="Peta"
        accent="dusun"
        description={`Temukan tempat ibadah, sekolah, tempat sejarah, fasilitas umum, rumah tokoh masyarakat, dan UMKM di ${site.namaDusun}.`}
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
              {['Semua', ...kategoriAda].map((k) => (
                <button key={k} type="button" onClick={() => setKat(k)} aria-pressed={kat === k}>
                  <Badge tone={kat === k ? 'lime' : 'neutral'} dot={kat === k}>
                    {k}
                  </Badge>
                </button>
              ))}
            </div>
            <ul className="flex flex-col gap-1">
              {places.length + umkmCocok.length === 0 && (
                <li className="p-3 text-body-sm text-fg-secondary">
                  {peta.titik.length + umkm.length === 0 ? 'Belum ada tempat yang ditandai.' : 'Tidak ada tempat yang cocok.'}
                </li>
              )}
              {places.map((t) => {
                const Icon = iconKategori[t.kategori] ?? MapPin
                const on = active === t.nama
                return (
                  <li
                    key={t.nama}
                    className={cn(
                      'flex items-center gap-1 rounded-lg border pr-2 transition',
                      on ? 'border-line-glass bg-accent-soft' : 'border-transparent hover:bg-subtle',
                    )}
                  >
                    <button type="button" onClick={() => setActive(t.nama)} className="flex min-w-0 flex-1 items-center gap-3 p-3 text-left">
                      {t.kode ? (
                        <PinIkon t={t} className="h-10 w-[30px] shrink-0" />
                      ) : (
                        <span
                          className="flex size-10 shrink-0 items-center justify-center rounded-md text-white"
                          style={{ backgroundColor: warnaPin(t) }}
                        >
                          <Icon className="size-[18px]" aria-hidden />
                        </span>
                      )}
                      <span className="flex min-w-0 flex-1 flex-col text-body-sm">
                        <span className="truncate font-medium text-fg">{t.nama}</span>
                        <span className="truncate text-fg-secondary">{[t.keterangan, t.kategori].filter(Boolean).join(' · ')}</span>
                      </span>
                    </button>
                    {t.gmaps && (
                      <a
                        href={t.gmaps}
                        target="_blank"
                        rel="noreferrer"
                        className="flex size-9 shrink-0 items-center justify-center rounded-md text-icon-secondary hover:bg-subtle hover:text-fg"
                        aria-label={`Buka ${t.nama} di Google Maps`}
                        title="Buka di Google Maps"
                      >
                        <ExternalLink className="size-[18px]" aria-hidden />
                      </a>
                    )}
                  </li>
                )
              })}
              {umkmCocok.map((p) => {
                const isi = (
                  <>
                    {p.foto ? (
                      <Photo src={p.foto} label={`Foto ${p.nama}`} rounded="rounded-md" className="size-10 shrink-0" />
                    ) : (
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-accent-soft text-icon-brand">
                        <Store className="size-[18px]" aria-hidden />
                      </span>
                    )}
                    <span className="min-w-0 flex-1 truncate text-body-sm font-medium text-fg">{p.nama}</span>
                    {p.gmaps && <ExternalLink className="size-[18px] shrink-0 text-icon-secondary" aria-hidden />}
                  </>
                )
                return (
                  <li key={'umkm-' + p.id}>
                    {p.gmaps ? (
                      <a
                        href={p.gmaps}
                        target="_blank"
                        rel="noreferrer"
                        title="Buka di Google Maps"
                        aria-label={`${p.nama} — buka di Google Maps`}
                        className="flex items-center gap-3 rounded-lg border border-transparent p-3 pr-4 transition hover:bg-subtle"
                      >
                        {isi}
                      </a>
                    ) : (
                      <div className="flex items-center gap-3 p-3 pr-4">{isi}</div>
                    )}
                  </li>
                )
              })}
            </ul>
          </aside>

          <MapPreview
            className="aspect-square w-full flex-1 rounded-xl border border-line-glass lg:aspect-auto lg:h-[720px]"
            places={places}
            active={active}
            onSelect={setActive}
          >
            <div className="absolute bottom-4 left-4 hidden flex-wrap items-center gap-x-4 gap-y-2 rounded-full border border-line bg-glass px-4 py-2 text-body-sm text-fg shadow-panel md:flex">
              <span className="inline-flex items-center gap-1.5">
                <PinIkon t={{ kategori: 'Fasilitas umum' }} className="h-5 w-[15px]" /> Fasilitas
              </span>
              <span className="inline-flex items-center gap-1.5">
                <PinIkon t={{ kategori: 'Tokoh masyarakat' }} className="h-5 w-[15px]" /> Tokoh masyarakat
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-6 border-t-[3px] border-dotted border-[#e11d1d]" aria-hidden /> Batas {site.namaDusun}
              </span>
            </div>
          </MapPreview>
        </div>
      </Section>
    </>
  )
}
