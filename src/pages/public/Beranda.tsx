import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Home, MapPin, Map as MapIcon, MessageCircle, Newspaper, Search, Store } from 'lucide-react'
import { gambarPeta, kategoriPeta } from '../../data/konten'
import { useBerita, useKegiatan, usePenduduk, usePeta, usePotensi, useProduk, useProfil, useSitus } from '../../data/hooks'
import { MapPreview } from '../../components/ui/MapPreview'
import { totalPenduduk } from '../../data/penduduk'
import { Section, HeaderRow } from '../../components/layout/Section'
import { SectionHeader } from '../../components/ui/SectionHeader'
import { Badge } from '../../components/ui/Badge'
import { ButtonA, ButtonLink, buttonClass } from '../../components/ui/Button'
import { NewsCard, PersonCard, PotensiCard, UmkmCard } from '../../components/ui/Cards'
import { Photo } from '../../components/ui/PhotoPlaceholder'
import { cn } from '../../lib/cn'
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
  const [site] = useSitus()
  const submit = (e: FormEvent) => {
    e.preventDefault()
    navigate(`/cari?q=${encodeURIComponent(q.trim())}`)
  }
  const wilayah = [site.kelurahan, site.desa].filter(Boolean).join(', ')
  return (
    <section className="relative isolate overflow-hidden bg-brand-strong">
      {site.heroFoto && (
        <>
          <Photo src={site.heroFoto} rounded="" className="absolute inset-0 -z-10 size-full" />
          <div className="absolute inset-0 -z-10 bg-brand-strong/80" />
        </>
      )}
      <div className="container-page grid items-center gap-10 py-12 md:py-16 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:py-20">
        <div className="flex flex-col items-start gap-6">
          <h1 className="font-display text-[40px] leading-[50px] font-bold tracking-[-1.2px] text-fg-on-dark md:text-[60px] md:leading-[70px] md:tracking-[-1.8px]">
            Selamat datang di <span className="garis-batas">{site.namaDusun}</span>
          </h1>
          <p className="max-w-[560px] text-body text-fg-on-dark-muted md:text-body-lg">
            {wilayah ? `Padukuhan di ${wilayah}. ` : ''}Profil, data warga, potensi, UMKM, peta, dan kabar kegiatan dusun ada di sini.
          </p>
          <form onSubmit={submit} role="search" className="flex w-full max-w-[560px] items-center gap-2 rounded-md bg-glass p-1.5 pl-4">
            <Search className="size-5 shrink-0 text-icon-secondary" aria-hidden />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Cari berita, UMKM, atau tempat"
              aria-label="Cari di website dusun"
              className="min-h-11 min-w-0 flex-1 bg-transparent text-body text-fg outline-none placeholder:text-fg-secondary"
            />
            <button type="submit" className={buttonClass('sun', 'md', 'px-5')}>
              Cari
            </button>
          </form>
        </div>
        {/* Potongan Papan Peta Informasi: wajah dusun yang sebenarnya, dengan garis batasnya */}
        <Link to="/peta" className="group relative block overflow-hidden rounded-xl border border-line-glass-dark" aria-label={`Buka peta ${site.namaDusun}`}>
          <img
            src={gambarPeta}
            alt={`Citra satelit ${site.namaDusun} dengan garis batas dusun`}
            width={1600}
            height={1608}
            fetchPriority="high"
            className="aspect-[4/3] w-full object-cover object-[50%_40%] transition group-hover:scale-[1.02]"
          />
          <span className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-md bg-glass px-3 py-2 text-body-sm font-semibold text-fg shadow-panel">
            <MapIcon className="size-4 text-icon-brand" aria-hidden />
            Lihat peta dusun
          </span>
        </Link>
      </div>
    </section>
  )
}

const quick = [
  { icon: Home, title: 'Profil dusun', sub: 'Sejarah & pengurus', to: '/profil' },
  { icon: Store, title: 'Potensi & UMKM', sub: 'Usaha warga', to: '/potensi' },
  { icon: MapPin, title: 'Peta dusun', sub: 'Tempat penting', to: '/peta' },
  { icon: Newspaper, title: 'Kabar dusun', sub: 'Kegiatan terbaru', to: '/kabar' },
]

/** Penunjuk arah ke halaman utama, seperti papan petunjuk di mulut gang. */
function QuickLinks() {
  return (
    <nav aria-label="Halaman utama" className="border-b border-line bg-page">
      <ul className="container-page grid grid-cols-2 lg:grid-cols-4">
        {quick.map((item, i) => (
          <li key={item.to} className={cn('border-line', i % 2 === 1 && 'border-l', i >= 2 && 'border-t lg:border-t-0', i === 2 && 'lg:border-l')}>
            <Link to={item.to} className="flex min-h-11 items-center gap-3 px-2 py-4 transition hover:bg-subtle sm:px-4 lg:py-5">
              <item.icon className="size-5 shrink-0 text-icon-brand" aria-hidden />
              <span className="flex min-w-0 flex-col">
                <span className="text-body-sm font-bold text-fg sm:text-body">{item.title}</span>
                <span className="hidden truncate text-body-sm text-fg-secondary sm:block">{item.sub}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

function DalamAngka() {
  const p = usePenduduk()[0]
  const [site] = useSitus()
  const t = totalPenduduk(p)
  const stats = [
    { value: formatNumber(t.jiwa), label: 'jiwa' },
    { value: formatNumber(t.kk), label: 'kepala keluarga' },
    { value: formatNumber(t.laki), label: 'laki-laki' },
    { value: formatNumber(t.perempuan), label: 'perempuan' },
    { value: String(t.rt), label: 'RT' },
    ...(p.ringkasan.luas ? [{ value: p.ringkasan.luas, label: 'luas wilayah' }] : []),
  ]
  if (t.jiwa === 0) return null
  return (
    <Section inner="lg:py-20">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeader title="Dusun dalam" accent="angka" description={`Data kependudukan ${site.namaDusun} tahun ${p.tahun}, dari catatan pengurus dusun.`} />
        <Link to="/data-penduduk" className="shrink-0 text-body font-semibold text-fg-brand underline-offset-4 hover:underline">
          Lihat data penduduk lengkap
        </Link>
      </div>
      <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-line pt-8 sm:grid-cols-3 md:mt-10 lg:flex lg:flex-wrap lg:justify-between">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col gap-1">
            <dt className="order-2 text-body-sm text-fg-secondary">{s.label}</dt>
            <dd className="order-1 font-display text-[34px] leading-[40px] font-bold tracking-[-0.8px] text-fg md:text-[44px] md:leading-[52px]">{s.value}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}

function Sambutan() {
  const [site] = useSitus()
  const k = site.kepalaDusun
  if (!k.kutipan && !k.sambutan) return null
  return (
    <Section inner="lg:py-16">
      <div className="flex flex-col items-center gap-10 lg:flex-row lg:gap-16">
        {k.foto && (
          <Photo
            src={k.foto}
            label="Foto Kepala Dusun"
            rounded="rounded-xl"
            className="aspect-[6/7] w-full max-w-[480px] shrink-0 lg:h-[560px] lg:w-[480px]"
          />
        )}
        <div className="flex flex-1 flex-col items-start gap-8">
          <p className="text-caption text-fg-brand">Sambutan Kepala Dusun</p>
          {k.kutipan && (
            <p className="font-display text-[22px] leading-[32px] font-bold tracking-[-0.28px] text-fg md:text-[28px] md:leading-[38px]">
              “{k.kutipan}”
            </p>
          )}
          <p className="text-body whitespace-pre-line md:text-body-lg text-fg-secondary">{k.sambutan}</p>
          <div className="flex items-center gap-3">
            <span className="pembatas w-10" aria-hidden />
            <div>
              <p className="text-body font-semibold text-fg">{k.nama}</p>
              <p className="text-body-sm text-fg-secondary">Kepala {site.namaDusun}</p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}

function PotensiSection() {
  const [pot] = usePotensi()
  const u = pot.unggulan
  const kartu = [
    { judul: u.kartuJudul, deskripsi: u.kartuDeskripsi, foto: u.foto, fotoLabel: u.fotoLabel },
    ...pot.daftar,
  ]
    .filter((p) => p.judul)
    .slice(0, 3)
  if (kartu.length === 0) return null
  return (
    <Section tone="subtle">
      <HeaderRow
        action={
          <ButtonLink to="/potensi" variant="secondary" size="sm">
            Semua potensi
          </ButtonLink>
        }
      >
        <SectionHeader
          title="Kebanggaan"
          accent="Susukan"
          description="Tempat bersejarah dan warisan budaya yang dijaga warga."
        />
      </HeaderRow>
      {/* Potensi unggulan lebih besar dari yang lain: urutan penting, bukan kartu seragam */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2">
        {kartu.map((p, i) => (
          <div key={p.judul} className={cn('flex', i === 0 && 'md:col-span-2 lg:row-span-2')}>
            <PotensiCard
              title={p.judul}
              description={p.deskripsi}
              photo={p.foto}
              photoLabel={p.fotoLabel}
              to="/potensi"
              imageHeight={i === 0 ? 'h-60 lg:flex-1 lg:min-h-[360px]' : 'h-44'}
            />
          </div>
        ))}
      </div>
    </Section>
  )
}

function ProdukSection() {
  const produk = useProduk()[0].filter((p) => p.aktif && p.nama)
  if (produk.length === 0) return null
  return (
    <Section>
      <HeaderRow
        action={
          <ButtonLink to="/potensi#katalog" variant="secondary" size="sm">
            Semua UMKM
          </ButtonLink>
        }
      >
        <SectionHeader
          title="UMKM"
          accent="warga"
          description="Dukung usaha warga dengan datang langsung ke tokonya."
        />
      </HeaderRow>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {produk.slice(0, 6).map((p) => (
          <UmkmCard key={p.id} name={p.nama} gmaps={p.gmaps} photo={p.foto} />
        ))}
      </div>
    </Section>
  )
}

function PetaSection() {
  const [peta] = usePeta()
  const adaUmkm = useProduk()[0].some((p) => p.aktif && p.nama)
  if (peta.titik.length === 0) return null
  const kategori = [...kategoriPeta.filter((k) => peta.titik.some((t) => t.kategori === k)), ...(adaUmkm ? ['UMKM'] : [])]
  return (
    <Section tone="brand">
      <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-16">
        <div className="flex flex-col items-start gap-8 lg:w-[480px] lg:shrink-0">
          <SectionHeader
            surface="dark"
            title="Peta"
            accent="dusun"
            description="Temukan tempat ibadah, sekolah, tempat sejarah, fasilitas umum, rumah tokoh masyarakat, dan UMKM di peta interaktif."
          />
          <div className="flex flex-wrap gap-2">
            {kategori.map((k) => (
              <Badge key={k} tone="onDark">
                {k}
              </Badge>
            ))}
          </div>
          <ButtonLink to="/peta" variant="onDark" icon={<MapIcon />}>
            Buka peta lengkap
          </ButtonLink>
        </div>
        <MapPreview className="aspect-square w-full flex-1 rounded-xl border border-line-glass-dark md:aspect-auto md:h-[520px]" />
      </div>
    </Section>
  )
}

function KabarSection() {
  const [berita] = useBerita()
  const [site] = useSitus()
  const terbit = berita.filter((b) => b.status === 'Terbit').sort((a, b) => b.tanggal.localeCompare(a.tanggal))
  if (terbit.length === 0) return null
  return (
    <Section>
      <HeaderRow
        action={
          <ButtonLink to="/kabar" variant="secondary" size="sm">
            Semua kabar
          </ButtonLink>
        }
      >
        <SectionHeader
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
  const [site] = useSitus()
  const pengurus = useProfil()[0].pengurusBeranda.filter((p) => p.nama)
  if (pengurus.length === 0) return null
  return (
    <Section tone="subtle">
      <SectionHeader
        align="center"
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
  const [keg] = useKegiatan()
  const [utama, ...lain] = keg.galeriBeranda.filter((g) => g.foto)
  if (!utama) return null
  return (
    <Section>
      <HeaderRow
        action={
          <ButtonLink to="/kabar#galeri" variant="secondary" size="sm">
            Semua foto
          </ButtonLink>
        }
      >
        <SectionHeader title="Momen" accent="di Susukan" />
      </HeaderRow>
      <div className={cn('grid gap-4 md:gap-6', lain.length > 0 && 'lg:grid-cols-2')}>
        <Photo src={utama.foto} label={utama.label} rounded="rounded-xl" className="h-[280px] w-full lg:h-[520px]" />
        {lain.length > 0 && (
          <div className="grid grid-cols-2 gap-4 md:gap-6">
            {lain.map((g, i) => (
              <Photo
                key={g.foto}
                src={g.foto}
                label={g.label}
                rounded="rounded-xl"
                className={cn(
                  'h-[180px] w-full',
                  lain.length === 1 ? 'lg:h-[520px]' : 'lg:h-[248px]',
                  (lain.length < 3 || i === 2) && 'col-span-2',
                )}
              />
            ))}
          </div>
        )}
      </div>
    </Section>
  )
}

function HubungiCTA() {
  const [site] = useSitus()
  return (
    <Section inner="lg:py-16">
      <div className="flex flex-col gap-8 rounded-xl bg-subtle p-8 md:p-12 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:p-14">
        <div className="flex flex-1 flex-col gap-3">
          <h2 className="font-display text-[30px] leading-[40px] font-bold tracking-[-0.6px] text-fg md:text-h1">
            Ada pertanyaan atau <span className="garis-batas">usulan</span>?
          </h2>
          <p className="text-body text-fg-secondary md:text-body-lg">
            {site.kontak.whatsapp ? 'Hubungi Kepala Dusun lewat WhatsApp.' : 'Kirim pesan Anda ke pengurus dusun.'}
            {site.kontak.jamLayanan && ` Layanan ${site.kontak.jamLayanan}.`}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          {site.kontak.whatsapp && (
            <ButtonA
              href={waLink(site.kontak.whatsapp, 'Halo Pak Dukuh, saya ingin bertanya.')}
              target="_blank"
              rel="noreferrer"
              icon={<MessageCircle />}
            >
              Chat WhatsApp Kadus
            </ButtonA>
          )}
          <ButtonLink to="/kontak#saran" variant="secondary">
            Tulis saran
          </ButtonLink>
        </div>
      </div>
    </Section>
  )
}
