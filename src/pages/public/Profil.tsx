import { createElement } from 'react'
import { Grid2x2, Map, MapPin, Maximize, TrendingUp, Users } from 'lucide-react'
import { PageHero } from '../../components/layout/PageHero'
import { Section } from '../../components/layout/Section'
import { SectionHeader } from '../../components/ui/SectionHeader'
import { Badge } from '../../components/ui/Badge'
import { InfoCard, PersonCard, StatCard, glassCard } from '../../components/ui/Cards'
import { Photo } from '../../components/ui/PhotoPlaceholder'
import { usePenduduk, useProfil, useSitus } from '../../data/hooks'
import { ikonLembaga } from '../../components/ui/ikonLembaga'
import { cn } from '../../lib/cn'

export default function Profil() {
  const [site] = useSitus()
  const [profil] = useProfil()
  const [penduduk] = usePenduduk()
  const { sejarah, geografis: geo, struktur } = profil

  const stats = [
    { icon: <Maximize />, nilai: geo.luas, label: 'Luas wilayah' },
    { icon: <Grid2x2 />, nilai: penduduk.perRT.length > 0 ? String(penduduk.perRT.length) : '', label: 'Rukun tetangga' },
    { icon: <TrendingUp />, nilai: geo.ketinggian, label: 'Mdpl (ketinggian)' },
    { icon: <MapPin />, nilai: geo.jarakKantorDesa, label: 'Ke kantor desa' },
  ].filter((s) => s.nilai)
  const batas = geo.batas.filter((b) => b.wilayah)
  const rt = struktur.rt.filter((p) => p.nama)
  const rw = struktur.rw.filter((p) => p.nama)
  const adaSejarah = sejarah.paragraf.some(Boolean) || sejarah.timeline.length > 0
  const adaWilayah = stats.length > 0 || batas.length > 0 || !!geo.fotoPeta
  const adaPengurus = !!struktur.kadus.nama || rw.length > 0 || rt.length > 0
  const adaIsi = adaSejarah || !!profil.visi || profil.misi.length > 0 || adaWilayah || adaPengurus || profil.lembaga.length > 0

  return (
    <>
      <PageHero
        eyebrow="Profil dusun"
        title="Mengenal"
        accent={site.namaDusun.replace(/^Dusun\s+/i, '')}
        description="Sejarah, visi misi, kondisi wilayah, dan orang-orang yang menggerakkan dusun kami."
      />

      {!adaIsi && (
        <Section>
          <p className="text-body-lg text-fg-secondary">Profil dusun sedang disiapkan.</p>
        </Section>
      )}

      {/* Sejarah */}
      {adaSejarah && (
      <Section>
        <div className="flex flex-col gap-10 lg:flex-row lg:gap-16">
          <div className="flex flex-1 flex-col gap-8">
            <SectionHeader eyebrow="Sejarah" title="Asal-usul" accent="nama Susukan" />
            {sejarah.paragraf.map((p, i) => (
              <p key={i} className="text-body whitespace-pre-line md:text-body-lg text-fg-secondary">
                {p}
              </p>
            ))}
            {sejarah.timeline.length > 0 && (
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
            )}
          </div>
          {sejarah.foto && (
            <Photo
              src={sejarah.foto}
              label="Foto lama / suasana dusun"
              rounded="rounded-xl"
              className="h-[360px] w-full lg:h-[640px] lg:w-[520px] lg:shrink-0"
            />
          )}
        </div>
      </Section>
      )}

      {/* Visi Misi */}
      {(profil.visi || profil.misi.length > 0) && (
      <Section tone="subtle">
        <SectionHeader eyebrow="Arah dusun" title="Visi &" accent="misi" />
        <div className="mt-8 grid gap-6 md:mt-12 lg:grid-cols-2">
          {profil.visi && (
          <div className="flex flex-col items-start gap-8 rounded-xl bg-brand-strong p-8 md:p-12 dark:border dark:border-line">
            <Badge tone="onDark">Visi</Badge>
            <p className="font-display text-[22px] leading-[32px] font-bold tracking-[-0.28px] text-fg-on-dark md:text-[28px] md:leading-[38px]">
              “{profil.visi}”
            </p>
            {profil.visiCatatan && <p className="text-body-sm text-fg-on-dark-muted">{profil.visiCatatan}</p>}
          </div>
          )}
          {profil.misi.length > 0 && (
          <div className={cn(glassCard, 'flex flex-col items-start gap-4 p-8 md:p-12')}>
            <Badge>Misi</Badge>
            <ol className="flex flex-col gap-4">
              {profil.misi.map((m, i) => (
                <li key={i} className="flex items-start gap-4">
                  <span className="font-display text-[28px] leading-[28px] font-bold tracking-[-0.56px] text-fg-brand">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="text-body md:text-body-lg text-fg">{m}</span>
                </li>
              ))}
            </ol>
          </div>
          )}
        </div>
      </Section>
      )}

      {/* Geografis */}
      {adaWilayah && (
      <Section>
        <SectionHeader
          eyebrow="Wilayah"
          title="Kondisi"
          accent="geografis"
          description={`Letak, luas, dan batas wilayah ${site.namaDusun}.`}
        />
        <div className="mt-8 grid grid-cols-2 gap-4 md:mt-12 md:gap-6 lg:grid-cols-4">
          {stats.map((s) => (
            <StatCard key={s.label} icon={s.icon} value={s.nilai} label={s.label} />
          ))}
        </div>
        <div className="mt-6 flex flex-col gap-6 lg:flex-row">
          {geo.fotoPeta && (
            <Photo
              src={geo.fotoPeta}
              label="Peta batas wilayah"
              rounded="rounded-xl"
              className="h-[280px] w-full lg:h-[400px] lg:flex-1"
            />
          )}
          {batas.length > 0 && (
          <div className={cn(glassCard, 'flex flex-col gap-3 p-6 md:p-8 lg:w-[500px] lg:shrink-0')}>
            <h3 className="flex items-center gap-2 text-h3 text-fg">
              <Map className="size-5 text-icon-brand" aria-hidden /> Batas wilayah
            </h3>
            {batas.map((b) => (
              <div key={b.arah} className="flex justify-between gap-4 rounded-md bg-muted px-4 py-3 text-body">
                <span className="font-semibold text-fg">{b.arah}</span>
                <span className="text-right text-fg-secondary">{b.wilayah}</span>
              </div>
            ))}
          </div>
          )}
        </div>
      </Section>
      )}

      {/* Struktur */}
      {adaPengurus && (
      <Section tone="subtle">
        <SectionHeader
          align="center"
          eyebrow="Pengurus"
          title="Struktur"
          accent="organisasi"
          description={`Susunan pengurus ${site.namaDusun}${profil.periode ? ` periode ${profil.periode}` : ''}.`}
        />
        <div className="mt-8 flex flex-col items-center md:mt-12">
          {struktur.kadus.nama && (
            <div className="w-full max-w-[232px]">
              <PersonCard name={struktur.kadus.nama} role={struktur.kadus.jabatan} photo={struktur.kadus.foto} />
            </div>
          )}
          {rw.length > 0 && (
            <>
              {struktur.kadus.nama && <span className="h-8 w-0.5 bg-line-brand" aria-hidden />}
              <div className="flex w-full flex-wrap justify-center gap-4 md:gap-6">
                {rw.map((p, i) => (
                  <div key={i} className="w-full max-w-[232px] basis-[calc(50%-0.5rem)] md:basis-auto">
                    <PersonCard name={p.nama} role={p.jabatan} photo={p.foto} />
                  </div>
                ))}
              </div>
            </>
          )}
          {rt.length > 0 && (
            <>
              {(struktur.kadus.nama || rw.length > 0) && <span className="h-8 w-0.5 bg-line-brand" aria-hidden />}
              <div
                className="relative grid w-full grid-cols-2 gap-4 md:gap-6 lg:grid-cols-[repeat(var(--n),minmax(0,1fr))]"
                style={{ '--n': Math.min(rt.length, 6) } as React.CSSProperties}
              >
                {/* garis bus horizontal (desktop) */}
                <span
                  className="absolute top-0 hidden h-0.5 bg-line-brand lg:block"
                  style={{
                    left: `${50 / Math.min(rt.length, 6)}%`,
                    right: `${50 / Math.min(rt.length, 6)}%`,
                  }}
                  aria-hidden
                />
                {rt.map((p, i) => (
                  <div key={i} className="flex flex-col items-center">
                    <span className="hidden h-6 w-0.5 bg-line-brand lg:block" aria-hidden />
                    <div className="w-full">
                      <PersonCard name={p.nama} role={p.jabatan} photo={p.foto} />
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </Section>
      )}

      {/* Lembaga */}
      {profil.lembaga.length > 0 && (
      <Section>
        <SectionHeader
          eyebrow="Lembaga"
          title="Lembaga"
          accent="warga"
          description={`Wadah kegiatan warga ${site.namaDusun}.`}
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 md:mt-12 md:gap-6 lg:grid-cols-4">
          {profil.lembaga.map((l, i) => (
            <InfoCard key={i} icon={createElement(ikonLembaga[l.ikon]?.Icon ?? Users)} title={l.nama}>
              {l.keterangan}
            </InfoCard>
          ))}
        </div>
      </Section>
      )}
    </>
  )
}
