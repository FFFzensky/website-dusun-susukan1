import { useState } from 'react'
import { Home, User, Users } from 'lucide-react'
import { PageHero } from '../../components/layout/PageHero'
import { Section } from '../../components/layout/Section'
import { SectionHeader } from '../../components/ui/SectionHeader'
import { Badge } from '../../components/ui/Badge'
import { StatCard, glassCard } from '../../components/ui/Cards'
import { Tabs } from '../../components/ui/Tabs'
import { BarList, ColumnChart, DataTable, PyramidChart } from '../../components/ui/Charts'
import { usePenduduk, useSitus } from '../../data/hooks'
import { totalPenduduk } from '../../data/penduduk'
import { cn } from '../../lib/cn'
import { formatNumber } from '../../lib/format'

const rincianTabs = [
  { value: 'pendidikan', label: 'Pendidikan', judul: 'Tingkat pendidikan', sub: 'Pendidikan terakhir warga usia 5 tahun ke atas', kolom: 'Jenjang' },
  { value: 'pekerjaan', label: 'Pekerjaan', judul: 'Pekerjaan', sub: 'Mata pencaharian utama warga', kolom: 'Jenis pekerjaan' },
  { value: 'agama', label: 'Agama', judul: 'Agama', sub: 'Agama yang dianut warga', kolom: 'Agama' },
  { value: 'perkawinan', label: 'Perkawinan', judul: 'Status perkawinan', sub: 'Status perkawinan warga', kolom: 'Status' },
] as const

type RincianKey = (typeof rincianTabs)[number]['value']

export function Panel({ title, sub, children, className }: { title: string; sub?: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={cn(glassCard, 'flex min-w-0 flex-col gap-6 p-6 md:p-8', className)}>
      <div className="flex flex-col gap-1">
        <h3 className="text-h3 text-fg">{title}</h3>
        {sub && <p className="text-body-sm text-fg-secondary">{sub}</p>}
      </div>
      {children}
    </div>
  )
}

export default function DataPenduduk() {
  const [p] = usePenduduk()
  const [site] = useSitus()
  const [tab, setTab] = useState<RincianKey>('pendidikan')
  const r = p.ringkasan
  const t = totalPenduduk(p)
  const total = t.jiwa || 1
  const pct = (n: number) => `${((n / total) * 100).toFixed(1).replace('.', ',')}%`
  const ada = (baris: { jumlah: number }[]) => baris.some((b) => b.jumlah > 0)
  const tabs = rincianTabs.filter((x) => ada(p[x.value]))
  const active = tabs.find((x) => x.value === tab) ?? tabs[0]

  return (
    <>
      <PageHero
        eyebrow="Data dusun"
        title="Data"
        accent="penduduk"
        description={`Gambaran kependudukan ${site.namaDusun} dalam angka dan grafik yang mudah dibaca.`}
      />

      {t.jiwa === 0 && !active && (
        <Section>
          <p className="text-body-lg text-fg-secondary">Data penduduk belum tersedia.</p>
        </Section>
      )}

      {t.jiwa > 0 && (
      <Section>
        <div className="mb-8 flex flex-col gap-6 md:mb-12 md:flex-row md:items-end md:justify-between">
          <SectionHeader eyebrow="Ringkasan" title="Dalam" accent="angka" />
          {p.diperbarui && <Badge tone="neutral">Diperbarui {p.diperbarui}</Badge>}
        </div>
        <div className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
          <StatCard icon={<Users />} value={formatNumber(t.jiwa)} label="Jumlah penduduk" trend={r.trendPenduduk} />
          <StatCard icon={<Home />} value={formatNumber(t.kk)} label="Kepala keluarga" trend={r.trendKK} />
          <StatCard icon={<User />} value={formatNumber(t.laki)} label="Laki-laki" trend={pct(t.laki)} />
          <StatCard icon={<User />} value={formatNumber(t.perempuan)} label="Perempuan" trend={pct(t.perempuan)} />
        </div>
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <Panel title="Penduduk per RT" sub="Jumlah jiwa di setiap rukun tetangga">
            <ColumnChart data={p.perRT.map((x) => ({ label: x.label, jumlah: x.laki + x.perempuan }))} />
          </Panel>
          {p.piramida.some((x) => x.laki + x.perempuan > 0) && (
            <Panel title="Piramida penduduk" sub="Kelompok umur menurut jenis kelamin" className="self-start">
              <PyramidChart data={p.piramida} />
            </Panel>
          )}
        </div>
      </Section>
      )}

      {active && (
      <Section tone="subtle">
        <div className="mb-8 flex flex-col gap-6 md:mb-12 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="Rincian"
            title="Lebih"
            accent="dekat"
            description="Pendidikan, pekerjaan, agama, dan status perkawinan warga."
          />
          <Tabs<RincianKey> label="Kategori rincian" items={tabs} value={active.value} onChange={setTab} />
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          <Panel title={active.judul} sub={active.sub}>
            <BarList data={p[active.value]} />
          </Panel>
          <Panel title={`Tabel ${active.label.toLowerCase()}`} sub="Jumlah dan persentase warga">
            <DataTable data={p[active.value]} head={[active.kolom, 'Jumlah']} />
          </Panel>
        </div>
        <p className="mt-8 text-body-sm text-fg-secondary md:mt-12">
          Sumber: data Kadus dan kantor desa.
        </p>
      </Section>
      )}
    </>
  )
}
