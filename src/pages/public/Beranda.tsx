import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Grid2x2,
  Home,
  MapPin,
  Map as MapIcon,
  Maximize,
  MessageCircle,
  Newspaper,
  Search,
  Store,
  User,
  Users,
} from 'lucide-react'
import { site } from '../../data/site'
import { galeriBeranda, pengurus, potensi, titikPeta, kategoriPeta } from '../../data/content'
import { useBerita, usePenduduk, useProduk } from '../../data/hooks'
import { totalPenduduk } from '../../data/penduduk'
import { Section, HeaderRow } from '../../components/layout/Section'
import { SectionHeader } from '../../components/ui/SectionHeader'
import { Badge } from '../../components/ui/Badge'
import { ButtonA, ButtonLink } from '../../components/ui/Button'
import { NewsCard, PersonCard, PotensiCard, ProductCard, StatCard } from '../../components/ui/Cards'
import { Photo } from '../../components/ui/PhotoPlaceholder'
import { formatNumber, formatTanggal, waLink } from '../../lib/format'

export default function Beranda() {
  return (
    <>
      <Hero />
      <QuickLinks />
      <DalamAngka />
      <Sambutan />
      <PotensiSection />
      <ProdukSection />
      <PetaSection />
      <KabarSection />
      <PengurusSection />
      <GaleriSection />
      <HubungiCTA />
    </>
  )
}

function Hero() {
  const [q, setQ] = useState('')
  const navigate = useNavigate()
  const submit = (e: FormEvent) => {
    e.preventDefault()
    navigate(`/cari?q=${encodeURIComponent(q.trim())}`)
  }
  return (
    <section className="relative isolate overflow-hidden bg-brand-strong lg:pb-16">
      {site.heroFoto && (
        <>
          <img src={site.heroFoto} alt="" className="absolute inset-0 -z-10 size-full object-cover" />
          <div className="absolute inset-0 -z-10 bg-black/35" />
        </>
      )}
      <div className="container-page flex flex-col items-center gap-6 py-16 text-center md:py-24">
        <h1 className="font-display text-[40px] leading-[48px] font-bold tracking-[-1px] text-fg-on-dark md:text-display">
          Temukan Pesona
          <br />
          {site.namaDusun}
        </h1>
        <p className="max-w-[640px] text-body md:text-body-lg text-fg-on-dark opacity-85">
          Kenali profil, data warga, potensi alam, produk UMKM, dan kabar kegiatan dusun kami dalam satu tempat.
        </p>
        <form
          onSubmit={submit}
          role="search"
          className="flex w-full max-w-[620px] items-center gap-2 rounded-full bg-glass py-2 pr-2 pl-5 shadow-raised md:pl-6"
        >
          <Search className="size-5 shrink-0 text-icon-secondary" aria-hidden />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Cari berita, produk UMKM, atau tempat…"
            aria-label="Cari"
            className="min-w-0 flex-1 bg-transparent text-body text-fg outline-none placeholder:text-fg-secondary"
          />
          <button
            type="submit"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-accent px-4 py-3 text-body font-semibold text-fg-on-accent transition hover:brightness-110 md:px-6"
          >
            Cari <Search className="size-[18px]" aria-hidden />
          </button>
        </form>
      </div>
    </section>
  )
}

const quick = [
  { icon: Home, title: 'Profil Dusun', short: 'Profil', sub: 'Sejarah & pengurus', to: '/profil' },
  { icon: Store, title: 'Potensi & UMKM', short: 'Potensi & UMKM', sub: 'Produk warga', to: '/potensi' },
  { icon: MapPin, title: 'Peta Dusun', short: 'Peta', sub: 'Lokasi penting', to: '/peta' },
  { icon: Newspaper, title: 'Kabar Dusun', short: 'Kabar', sub: 'Kegiatan terbaru', to: '/kabar' },
]

function QuickLinks() {
  return (
    <section className="relative bg-page">
      {/* Versi HP: 4 kartu 2×2 */}
      <div className="container-page grid grid-cols-2 gap-3 pt-6 lg:hidden">
        {quick.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className="flex min-w-0 items-center gap-3 rounded-xl border border-line-glass bg-glass p-3 shadow-panel"
          >
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-fg text-page">
              <item.icon className="size-[18px]" aria-hidden />
            </span>
            <span className="text-body-sm font-medium text-fg">{item.short}</span>
          </Link>
        ))}
      </div>

      {/* Versi desktop: bar mengambang */}
      <div className="absolute inset-x-0 top-0 hidden h-14 bg-brand-strong lg:block" aria-hidden />
      <div className="container-page relative hidden lg:block">
        <div className="flex items-center gap-6 rounded-xl border border-line-glass bg-glass p-6 shadow-raised">
          {quick.map((item, i) => (
            <div key={item.to} className="contents">
              {i > 0 && <span className="h-10 w-px shrink-0 bg-line" aria-hidden />}
              <Link to={item.to} className="flex min-w-0 flex-1 items-center gap-3 rounded-lg transition hover:opacity-80">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-fg text-page">
                  <item.icon className="size-5" aria-hidden />
                </span>
                <span className="flex min-w-0 flex-col">
                  <span className="truncate text-body font-semibold text-fg">{item.title}</span>
                  <span className="truncate text-body-sm text-fg-secondary">{item.sub}</span>
                </span>
              </Link>
            </div>
          ))}
          <ButtonLink to="/profil" icon={<ArrowRight />}>
            Jelajahi
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}

function DalamAngka() {
  const p = usePenduduk()[0]
  const t = totalPenduduk(p)
  const stats = [
    { icon: <Users />, value: formatNumber(t.jiwa), label: 'Jumlah penduduk' },
    { icon: <Home />, value: formatNumber(t.kk), label: 'Kepala keluarga' },
    { icon: <User />, value: formatNumber(t.laki), label: 'Laki-laki' },
    { icon: <User />, value: formatNumber(t.perempuan), label: 'Perempuan' },
    { icon: <Grid2x2 />, value: String(t.rt), label: 'Rukun tetangga' },
    { icon: <Maximize />, value: p.ringkasan.luas, label: 'Luas wilayah' },
  ]
  return (
    <Section inner="lg:pt-16">
      <SectionHeader
        align="center"
        eyebrow="Data dusun"
        title="Dusun dalam"
        accent="angka"
        description={`Ringkasan kependudukan ${site.namaDusun} per ${p.tahun}.`}
      />
      <div className="mt-8 grid grid-cols-2 gap-4 md:mt-12 md:grid-cols-3 md:gap-6 xl:grid-cols-6">
        {stats.map((s) => (
          <StatCard key={s.label} {...s} />
        ))}
      </div>
      <p className="mt-8 text-center text-body-sm text-fg-secondary md:mt-12">
        <Link to="/data-penduduk" className="font-medium text-fg-brand hover:underline">
          Lihat data penduduk lengkap →
        </Link>
      </p>
    </Section>
  )
}

function Sambutan() {
  return (
    <Section inner="lg:py-16">
      <div className="flex flex-col items-center gap-10 lg:flex-row lg:gap-16">
        <Photo
          src={site.kepalaDusun.foto}
          label="Foto Kepala Dusun"
          rounded="rounded-xl"
          className="aspect-[6/7] w-full max-w-[480px] shrink-0 lg:h-[560px] lg:w-[480px]"
        />
        <div className="flex flex-1 flex-col items-start gap-8">
          <Badge>Sambutan Kepala Dusun</Badge>
          <p className="font-display text-[22px] leading-[32px] font-bold tracking-[-0.28px] text-fg md:text-[28px] md:leading-[38px]">
            “Website ini kami hadirkan agar siapa pun dapat mengenal Susukan 1 — tanahnya, warganya, dan semangat
            gotong royongnya.”
          </p>
          <p className="text-body md:text-body-lg text-fg-secondary">
            Melalui website ini kami ingin memperkenalkan potensi dusun, mempermudah warga mendapatkan informasi, dan
            mendukung produk UMKM warga. Terima kasih kepada tim KKN yang telah membantu mewujudkannya.
          </p>
          <div className="flex items-center gap-3">
            <span className="h-0.5 w-10 bg-accent" aria-hidden />
            <div>
              <p className="text-body font-semibold text-fg">{site.kepalaDusun.nama}</p>
              <p className="text-body-sm text-fg-secondary">Kepala {site.namaDusun}</p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}

function PotensiSection() {
  return (
    <Section tone="subtle">
      <HeaderRow
        action={
          <ButtonLink to="/potensi" variant="secondary" size="sm" icon={<ArrowUpRight />}>
            Semua potensi
          </ButtonLink>
        }
      >
        <SectionHeader
          eyebrow="Potensi"
          title="Potensi"
          accent="dusun kami"
          description="Kekayaan alam dan keterampilan warga yang siap tumbuh bersama."
        />
      </HeaderRow>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {potensi.map((p) => (
          <PotensiCard key={p.judul} title={p.judul} description={p.deskripsi} photo={p.foto} photoLabel={p.fotoLabel} />
        ))}
      </div>
    </Section>
  )
}

function ProdukSection() {
  const [produk] = useProduk()
  return (
    <Section>
      <HeaderRow
        action={
          <ButtonLink to="/potensi#katalog" variant="secondary" size="sm" icon={<ArrowUpRight />}>
            Semua produk
          </ButtonLink>
        }
      >
        <SectionHeader
          eyebrow="Beli dari dusun"
          title="Produk"
          accent="warga"
          description="Dukung usaha warga — pesan langsung lewat WhatsApp."
        />
      </HeaderRow>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {produk
          .filter((p) => p.aktif)
          .slice(0, 4)
          .map((p) => (
            <ProductCard
              key={p.id}
              name={p.nama}
              category={p.kategori}
              owner={p.pemilik}
              rt={p.rt}
              price={p.harga}
              whatsapp={p.whatsapp}
              photo={p.foto}
            />
          ))}
      </div>
    </Section>
  )
}

/**
 * Peta dusun. Kalau `site.mapsEmbedUrl` diisi, tampil iframe Google My Maps.
 * Kalau belum, tampil pratinjau dengan label-label tempat.
 */
export function MapPreview({
  className,
  places = titikPeta.slice(0, 5),
  active,
  onSelect,
  label = 'Embed Google My Maps',
  children,
}: {
  className?: string
  places?: typeof titikPeta
  active?: string
  onSelect?: (nama: string) => void
  label?: string
  children?: React.ReactNode
}) {
  if (site.mapsEmbedUrl) {
    return (
      <iframe
        title={`Peta ${site.namaDusun}`}
        src={site.mapsEmbedUrl}
        className={className}
        loading="lazy"
        allowFullScreen
      />
    )
  }
  return (
    <div className={`relative overflow-hidden ${className ?? ''}`}>
      <Photo label={label} rounded="" className="absolute inset-0 size-full" />
      {places.map((t) => {
        const on = active === t.nama
        return (
          <button
            type="button"
            key={t.nama}
            onClick={() => onSelect?.(t.nama)}
            style={{ left: `${t.x}%`, top: `${t.y}%` }}
            className={
              on
                ? 'absolute inline-flex items-center gap-2 rounded-full border border-line-glass-dark bg-accent px-3 py-1.5 text-body-sm font-medium whitespace-nowrap text-fg-on-accent shadow-panel'
                : 'absolute inline-flex items-center gap-2 rounded-full border border-line bg-glass px-3 py-1 text-body-sm font-medium whitespace-nowrap text-fg shadow-panel'
            }
          >
            <span className={on ? 'size-2.5 rounded-full bg-fg-on-accent' : 'size-2.5 rounded-full bg-accent'} aria-hidden />
            {t.label}
          </button>
        )
      })}
      {children}
    </div>
  )
}

function PetaSection() {
  return (
    <Section tone="brand">
      <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-16">
        <div className="flex flex-col items-start gap-8 lg:w-[480px] lg:shrink-0">
          <SectionHeader
            surface="dark"
            eyebrow="Peta"
            title="Jelajahi"
            accent="tiap sudutnya"
            description="Temukan tempat ibadah, sekolah, posyandu, UMKM, dan rumah pengurus di peta interaktif."
          />
          <div className="flex flex-wrap gap-2">
            {kategoriPeta.map((k) => (
              <Badge key={k} tone="onDark">
                {k}
              </Badge>
            ))}
          </div>
          <ButtonLink to="/peta" icon={<MapIcon />}>
            Buka peta lengkap
          </ButtonLink>
        </div>
        <MapPreview className="h-[360px] w-full flex-1 rounded-xl border border-line-glass-dark md:h-[520px]" />
      </div>
    </Section>
  )
}

function KabarSection() {
  const [berita] = useBerita()
  const terbit = berita.filter((b) => b.status === 'Terbit').sort((a, b) => b.tanggal.localeCompare(a.tanggal))
  return (
    <Section>
      <HeaderRow
        action={
          <ButtonLink to="/kabar" variant="secondary" size="sm" icon={<ArrowUpRight />}>
            Semua kabar
          </ButtonLink>
        }
      >
        <SectionHeader
          eyebrow="Kabar dusun"
          title="Kegiatan"
          accent="terbaru"
          description={`Cerita kegiatan warga dan program di ${site.namaDusun}.`}
        />
      </HeaderRow>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {terbit.slice(0, 3).map((b) => (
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
    </Section>
  )
}

function PengurusSection() {
  return (
    <Section tone="subtle">
      <SectionHeader
        align="center"
        eyebrow="Pengurus"
        title="Mereka yang"
        accent="melayani"
        description={`Kenali pengurus ${site.namaDusun} dan lembaga warganya.`}
      />
      <div className="mt-8 grid grid-cols-2 gap-4 md:mt-12 md:grid-cols-3 md:gap-6 lg:grid-cols-5">
        {pengurus.map((p, i) => (
          <PersonCard key={i} name={p.nama} role={p.jabatan} photo={p.foto} />
        ))}
      </div>
    </Section>
  )
}

function GaleriSection() {
  const [a, b, c, d] = galeriBeranda
  return (
    <Section>
      <HeaderRow
        action={
          <ButtonLink to="/kabar#galeri" variant="secondary" size="sm" icon={<ArrowUpRight />}>
            Semua foto
          </ButtonLink>
        }
      >
        <SectionHeader eyebrow="Galeri" title="Momen" accent="di Susukan" />
      </HeaderRow>
      <div className="grid gap-4 md:gap-6 lg:grid-cols-2">
        <Photo src={a.foto} label={a.label} rounded="rounded-xl" className="h-[280px] w-full lg:h-[520px]" />
        <div className="grid grid-cols-2 gap-4 md:gap-6">
          <Photo src={b.foto} label={b.label} rounded="rounded-xl" className="h-[180px] w-full lg:h-[248px]" />
          <Photo src={c.foto} label={c.label} rounded="rounded-xl" className="h-[180px] w-full lg:h-[248px]" />
          <Photo src={d.foto} label={d.label} rounded="rounded-xl" className="col-span-2 h-[180px] w-full lg:h-[248px]" />
        </div>
      </div>
    </Section>
  )
}

export function HubungiCTA() {
  return (
    <Section inner="lg:py-16">
      <div className="flex flex-col gap-8 rounded-xl bg-brand-strong p-8 md:p-12 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:p-16 dark:border dark:border-line">
        <div className="flex flex-1 flex-col gap-3">
          <h2 className="font-display text-[30px] leading-[38px] font-bold tracking-[-0.8px] md:text-h1">
            <span className="text-fg-on-dark">Ada pertanyaan?</span>
            <br />
            <span className="text-fg-on-brand-muted">kami siap membantu.</span>
          </h2>
          <p className="text-body md:text-body-lg text-fg-on-dark-muted">
            Hubungi Kepala Dusun lewat WhatsApp. Layanan {site.kontak.jamLayanan}.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <ButtonA
            href={waLink(site.kontak.whatsapp, 'Halo Pak Dukuh, saya ingin bertanya.')}
            target="_blank"
            rel="noreferrer"
            icon={<MessageCircle />}
          >
            Chat WhatsApp Kadus
          </ButtonA>
          <ButtonLink to="/kontak#saran" variant="onDark" icon={<ArrowUpRight />}>
            Kirim saran
          </ButtonLink>
        </div>
      </div>
    </Section>
  )
}
