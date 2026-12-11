import { useMemo, useState } from 'react'
import { ExternalLink, GraduationCap, Heart, Home, Landmark, MapPin, Store, User, type LucideIcon } from 'lucide-react'
import { PageHero } from '../../components/layout/PageHero'
import { Section } from '../../components/layout/Section'
import { SearchInput } from '../../components/ui/Form'
import { glassCard } from '../../components/ui/Cards'
import { kategoriPeta, kategoriUmkm, type Titik } from '../../data/konten'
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

  // UMKM diambil dari data UMKM (admin → UMKM). Yang diberi posisi oleh admin juga tampil sebagai penanda biru.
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
  const adaDiPeta = (p: { lat?: number; lng?: number }) => p.lat != null && p.lng != null
  const penandaUmkm: Titik[] = umkmCocok
    .filter(adaDiPeta)
    .map((p) => ({ nama: p.nama, kategori: kategoriUmkm, keterangan: 'UMKM', lat: p.lat as number, lng: p.lng as number, gmaps: p.gmaps }))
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
          {/* Di HP peta tampil dulu, daftar di bawahnya */}
          <aside className={cn(glassCard, 'order-2 flex flex-col gap-4 p-4 sm:p-6 lg:order-none lg:w-[400px] lg:shrink-0')}>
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
                <button
                  key={k}
                  type="button"
                  onClick={() => setKat(k)}
                  aria-pressed={kat === k}
                  className={cn(
                    'rounded-full border px-3 py-1.5 text-body-sm font-medium transition',
                    kat === k ? 'border-line-brand bg-accent-soft text-fg-brand' : 'border-line bg-glass text-fg-secondary hover:bg-subtle hover:text-fg',
                  )}
                >
                  {k}
                </button>
              ))}
            </div>
            <ul className="-mr-2 flex max-h-[440px] flex-col gap-1 overflow-y-auto pr-2 lg:max-h-[560px]">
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
                const foto = p.foto ? (
                  <Photo src={p.foto} label={`Foto ${p.nama}`} rounded="rounded-md" className="size-10 shrink-0" />
                ) : (
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-md text-white" style={{ backgroundColor: warnaPin({ kategori: kategoriUmkm }) }}>
                    <Store className="size-[18px]" aria-hidden />
                  </span>
                )
                const teks = (
                  <span className="flex min-w-0 flex-1 flex-col text-body-sm">
                    <span className="truncate font-medium text-fg">{p.nama}</span>
                    <span className="truncate text-fg-secondary">{adaDiPeta(p) ? 'UMKM' : 'UMKM · belum ada di peta'}</span>
                  </span>
                )
                const linkMaps = p.gmaps && (
                  <a
                    href={p.gmaps}
                    target="_blank"
                    rel="noreferrer"
                    className="flex size-9 shrink-0 items-center justify-center rounded-full text-icon-secondary hover:bg-subtle hover:text-fg"
                    aria-label={`Buka ${p.nama} di Google Maps`}
                    title="Buka di Google Maps"
                  >
                    <ExternalLink className="size-[18px]" aria-hidden />
                  </a>
                )
                const on = adaDiPeta(p) && active === p.nama
                return (
                  <li
                    key={'umkm-' + p.id}
                    className={cn(
                      'flex items-center gap-1 rounded-lg border pr-2 transition',
                      on ? 'border-line-glass bg-accent-soft' : 'border-transparent hover:bg-subtle',
                    )}
                  >
                    {adaDiPeta(p) ? (
                      <button type="button" onClick={() => setActive(p.nama)} className="flex min-w-0 flex-1 items-center gap-3 p-3 text-left">
                        {foto}
                        {teks}
                      </button>
                    ) : (
                      <div className="flex min-w-0 flex-1 items-center gap-3 p-3">
                        {foto}
                        {teks}
                      </div>
                    )}
                    {linkMaps}
                  </li>
                )
              })}
            </ul>
          </aside>

          <MapPreview
            className="order-1 aspect-square w-full flex-1 rounded-xl border border-line-glass sm:aspect-[4/3] lg:order-none lg:aspect-auto lg:h-[720px]"
            places={[...places, ...penandaUmkm]}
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
              {umkm.some(adaDiPeta) && (
                <span className="inline-flex items-center gap-1.5">
                  <PinIkon t={{ kategori: kategoriUmkm }} className="h-5 w-[15px]" /> UMKM
                </span>
              )}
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
