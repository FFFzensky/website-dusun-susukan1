import { Grid2x2, Heart, Map, MapPin, Maximize, Sprout, TrendingUp, Users } from 'lucide-react'
import { PageHero } from '../../components/layout/PageHero'
import { Section } from '../../components/layout/Section'
import { SectionHeader } from '../../components/ui/SectionHeader'
import { Badge } from '../../components/ui/Badge'
import { InfoCard, PersonCard, StatCard, glassCard } from '../../components/ui/Cards'
import { Photo } from '../../components/ui/PhotoPlaceholder'
import { geografis, misi, sejarah, visi } from '../../data/content'
import { site } from '../../data/site'
import { cn } from '../../lib/cn'

const geoIcon = { maximize: <Maximize />, grid: <Grid2x2 />, trending: <TrendingUp />, pin: <MapPin /> } as const

/** Struktur organisasi: Kadus -> Ketua RW -> Ketua RT. Isi nama & foto di sini. */
const struktur = {
  kadus: { nama: '[Nama Kadus]', jabatan: 'Kepala Dusun', foto: site.kepalaDusun.foto },
  rw: { nama: '[Nama Ketua]', jabatan: 'Ketua RW', foto: '' },
  rt: [
    { nama: '[Nama Ketua]', jabatan: 'Ketua RT 01', foto: '' },
    { nama: '[Nama Ketua]', jabatan: 'Ketua RT 02', foto: '' },
    { nama: '[Nama Ketua]', jabatan: 'Ketua RT 03', foto: '' },
    { nama: '[Nama Ketua]', jabatan: 'Ketua RT 04', foto: '' },
  ],
}

const lembaga = [
  { icon: <Heart />, nama: 'PKK', ket: 'Arisan, pelatihan keterampilan, dan kerajinan ibu-ibu. Ketua: [Nama].' },
  { icon: <Users />, nama: 'Karang Taruna', ket: 'Kegiatan pemuda, olahraga, dan acara 17 Agustus. Ketua: [Nama].' },
  { icon: <Heart />, nama: 'Posyandu', ket: 'Penimbangan balita dan cek lansia setiap bulan. Kader: [Nama].' },
  { icon: <Sprout />, nama: 'Kelompok Tani', ket: 'Pengelolaan irigasi, pupuk, dan jadwal tanam. Ketua: [Nama].' },
]

export default function Profil() {
  return (
    <>
      <PageHero
        eyebrow="Profil dusun"
        title="Mengenal"
        accent="Susukan 1"
        description="Sejarah, visi misi, kondisi wilayah, dan orang-orang yang menggerakkan dusun kami."
      />

      {/* Sejarah */}
      <Section>
        <div className="flex flex-col gap-10 lg:flex-row lg:gap-16">
          <div className="flex flex-1 flex-col gap-8">
            <SectionHeader eyebrow="Sejarah" title="Asal-usul" accent="nama Susukan" />
            {sejarah.paragraf.map((p, i) => (
              <p key={i} className="text-body md:text-body-lg text-fg-secondary">
                {p}
              </p>
            ))}
            <ol className="flex flex-col gap-3">
              {sejarah.timeline.map((t, i) => (
                <li key={i} className="flex items-center gap-4 rounded-lg border border-line bg-glass px-4 py-3">
                  <span className="w-24 shrink-0 font-display text-[24px] leading-[32px] font-bold tracking-[-0.56px] text-fg-brand md:text-[28px]">
                    {t.tahun}
                  </span>
                  <span className="text-body font-semibold text-fg">{t.peristiwa}</span>
                </li>
              ))}
            </ol>
          </div>
          <Photo
            src={sejarah.foto}
            label="Foto lama / suasana dusun"
            rounded="rounded-xl"
            className="h-[360px] w-full lg:h-[640px] lg:w-[520px] lg:shrink-0"
          />
        </div>
      </Section>

      {/* Visi Misi */}
      <Section tone="subtle">
        <SectionHeader eyebrow="Arah dusun" title="Visi &" accent="misi" />
        <div className="mt-8 grid gap-6 md:mt-12 lg:grid-cols-2">
          <div className="flex flex-col items-start gap-8 rounded-xl bg-brand-strong p-8 md:p-12 dark:border dark:border-line">
            <Badge tone="onDark">Visi</Badge>
            <p className="font-display text-[22px] leading-[32px] font-bold tracking-[-0.28px] text-fg-on-dark md:text-[28px] md:leading-[38px]">
              {visi}
            </p>
            <p className="text-body-sm text-fg-on-dark-muted">[Sesuaikan dengan visi resmi dusun/desa]</p>
          </div>
          <div className={cn(glassCard, 'flex flex-col items-start gap-4 p-8 md:p-12')}>
            <Badge>Misi</Badge>
            <ol className="flex flex-col gap-4">
              {misi.map((m, i) => (
                <li key={i} className="flex items-start gap-4">
                  <span className="font-display text-[28px] leading-[28px] font-bold tracking-[-0.56px] text-fg-brand">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="text-body md:text-body-lg text-fg">{m}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Section>

      {/* Geografis */}
      <Section>
        <SectionHeader
          eyebrow="Wilayah"
          title="Kondisi"
          accent="geografis"
          description={`Letak, luas, dan batas wilayah ${site.namaDusun}.`}
        />
        <div className="mt-8 grid grid-cols-2 gap-4 md:mt-12 md:gap-6 lg:grid-cols-4">
          {geografis.stats.map((s) => (
            <StatCard key={s.label} icon={geoIcon[s.icon as keyof typeof geoIcon]} value={s.nilai} label={s.label} />
          ))}
        </div>
        <div className="mt-6 flex flex-col gap-6 lg:flex-row">
          <Photo
            src={geografis.fotoPeta}
            label="Peta batas wilayah"
            rounded="rounded-xl"
            className="h-[280px] w-full lg:h-[400px] lg:flex-1"
          />
          <div className={cn(glassCard, 'flex flex-col gap-3 p-6 md:p-8 lg:w-[500px] lg:shrink-0')}>
            <h3 className="flex items-center gap-2 text-h3 text-fg">
              <Map className="size-5 text-icon-brand" aria-hidden /> Batas wilayah
            </h3>
            {geografis.batas.map((b) => (
              <div key={b.arah} className="flex justify-between gap-4 rounded-md bg-muted px-4 py-3 text-body">
                <span className="font-semibold text-fg">{b.arah}</span>
                <span className="text-fg-secondary">{b.wilayah}</span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Struktur */}
      <Section tone="subtle">
        <SectionHeader
          align="center"
          eyebrow="Pengurus"
          title="Struktur"
          accent="organisasi"
          description={`Susunan pengurus ${site.namaDusun} periode [tahun].`}
        />
        <div className="mt-8 flex flex-col items-center md:mt-12">
          <div className="w-full max-w-[232px]">
            <PersonCard name={struktur.kadus.nama} role={struktur.kadus.jabatan} photo={struktur.kadus.foto} />
          </div>
          <span className="h-8 w-0.5 bg-line-brand" aria-hidden />
          <div className="w-full max-w-[232px]">
            <PersonCard name={struktur.rw.nama} role={struktur.rw.jabatan} photo={struktur.rw.foto} />
          </div>
          <span className="h-8 w-0.5 bg-line-brand" aria-hidden />
          <div className="relative grid w-full grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
            {/* garis bus horizontal (desktop) */}
            <span
              className="absolute top-0 right-[12.5%] left-[12.5%] hidden h-0.5 bg-line-brand lg:block"
              aria-hidden
            />
            {struktur.rt.map((p) => (
              <div key={p.jabatan} className="flex flex-col items-center">
                <span className="hidden h-6 w-0.5 bg-line-brand lg:block" aria-hidden />
                <div className="w-full">
                  <PersonCard name={p.nama} role={p.jabatan} photo={p.foto} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Lembaga */}
      <Section>
        <SectionHeader
          eyebrow="Lembaga"
          title="Lembaga"
          accent="warga"
          description={`Wadah kegiatan warga ${site.namaDusun}.`}
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 md:mt-12 md:gap-6 lg:grid-cols-4">
          {lembaga.map((l) => (
            <InfoCard key={l.nama} icon={l.icon} title={l.nama}>
              {l.ket}
            </InfoCard>
          ))}
        </div>
      </Section>
    </>
  )
}
