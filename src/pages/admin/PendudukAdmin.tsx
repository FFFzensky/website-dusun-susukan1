import { useState } from 'react'
import { Check, Clock, Plus, Trash2 } from 'lucide-react'
import { AdminPage } from '../../components/admin/AdminLayout'
import { Button, IconButton } from '../../components/ui/Button'
import { TextField } from '../../components/ui/Form'
import { Tabs } from '../../components/ui/Tabs'
import { Toast } from '../../components/ui/Modal'
import { glassCard } from '../../components/ui/Cards'
import { usePenduduk } from '../../data/hooks'
import { totalPenduduk, type Baris, type DataPenduduk } from '../../data/penduduk'
import { useSession } from '../../lib/auth'
import { cn } from '../../lib/cn'
import { formatNumber } from '../../lib/format'

type Tab = 'rt' | 'umur' | 'pendidikan' | 'pekerjaan' | 'agama' | 'perkawinan' | 'umum'

const tabs: { value: Tab; label: string }[] = [
  { value: 'rt', label: 'Per RT' },
  { value: 'umur', label: 'Kelompok umur' },
  { value: 'pendidikan', label: 'Pendidikan' },
  { value: 'pekerjaan', label: 'Pekerjaan' },
  { value: 'agama', label: 'Agama' },
  { value: 'perkawinan', label: 'Perkawinan' },
  { value: 'umum', label: 'Umum' },
]

const cellInput =
  'w-full min-w-0 rounded-md border border-line bg-glass px-3 py-2 text-body-sm text-fg outline-none focus:border-[1.5px] focus:border-line-brand'

const num = (v: string) => Math.max(0, Number(v.replace(/\D/g, '')) || 0)

function bulanIni() {
  return new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
}

export default function PendudukAdmin() {
  const [saved, setSaved] = usePenduduk()
  const session = useSession()
  const [draft, setDraft] = useState<DataPenduduk>(saved)
  const [tab, setTab] = useState<Tab>('rt')
  const [toast, setToast] = useState<string | null>(null)

  const dirty = JSON.stringify(draft) !== JSON.stringify(saved)
  const t = totalPenduduk(draft)

  const update = (fn: (d: DataPenduduk) => DataPenduduk) => setDraft((d) => fn(structuredClone(d)))

  const simpan = () => {
    const next = { ...draft, diperbarui: bulanIni(), diperbaruiOleh: session?.nama }
    setSaved(next)
    setDraft(next)
    setToast('Data penduduk disimpan.')
  }

  return (
    <AdminPage title="Data penduduk" crumb="Data Penduduk">
      <div className="flex items-center gap-3 rounded-lg border border-line-glass bg-accent-soft px-5 py-3 text-body-sm text-fg">
        <Clock className="size-[18px] shrink-0 text-icon-brand" />
        <span>
          Terakhir diperbarui {saved.diperbarui}
          {saved.diperbaruiOleh ? ` oleh ${saved.diperbaruiOleh}` : ''}. Angka di website publik akan berubah setelah disimpan.
        </span>
      </div>

      <Tabs<Tab> label="Bagian data" items={tabs} value={tab} onChange={setTab} />

      <div className={cn(glassCard, 'overflow-x-auto border-line p-3')}>
        {tab === 'rt' && (
          <table className="w-full min-w-[640px] border-separate border-spacing-0 text-left">
            <thead>
              <tr className="text-caption text-fg-secondary">
                {['Rukun tetangga', 'Kepala keluarga', 'Laki-laki', 'Perempuan', 'Total jiwa', ''].map((h, i) => (
                  <th
                    key={i}
                    className={cn('bg-muted p-3 font-semibold', i === 0 && 'rounded-l-md', i === 5 && 'w-12 rounded-r-md')}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {draft.perRT.map((r, i) => (
                <tr key={i}>
                  <td className="border-b border-line p-3">
                    <input
                      aria-label="Nama RT"
                      className={cn(cellInput, 'border-transparent bg-transparent font-semibold text-body')}
                      value={r.label}
                      onChange={(e) => update((d) => ((d.perRT[i].label = e.target.value), d))}
                    />
                  </td>
                  {(['kk', 'laki', 'perempuan'] as const).map((k) => (
                    <td key={k} className="border-b border-line p-3">
                      <input
                        inputMode="numeric"
                        aria-label={`${k} ${r.label}`}
                        className={cellInput}
                        value={r[k]}
                        onChange={(e) => update((d) => ((d.perRT[i][k] = num(e.target.value)), d))}
                      />
                    </td>
                  ))}
                  <td className="border-b border-line p-3 font-display text-h3 text-fg-brand">{formatNumber(r.laki + r.perempuan)}</td>
                  <td className="border-b border-line p-3">
                    <IconButton
                      tone="danger"
                      aria-label={`Hapus ${r.label}`}
                      onClick={() => update((d) => ((d.perRT = d.perRT.filter((_, j) => j !== i)), d))}
                    >
                      <Trash2 />
                    </IconButton>
                  </td>
                </tr>
              ))}
              <tr className="font-display text-h3">
                <td className="p-3 font-sans text-body font-semibold text-fg">Total dusun</td>
                <td className="p-3 text-fg">{formatNumber(t.kk)}</td>
                <td className="p-3 text-fg">{formatNumber(t.laki)}</td>
                <td className="p-3 text-fg">{formatNumber(t.perempuan)}</td>
                <td className="p-3 text-fg-brand">{formatNumber(t.jiwa)}</td>
                <td />
              </tr>
            </tbody>
          </table>
        )}

        {tab === 'umur' && (
          <table className="w-full min-w-[520px] border-separate border-spacing-0 text-left">
            <thead>
              <tr className="text-caption text-fg-secondary">
                {['Kelompok umur', 'Laki-laki', 'Perempuan', 'Total'].map((h, i) => (
                  <th key={h} className={cn('bg-muted p-3 font-semibold', i === 0 && 'rounded-l-md', i === 3 && 'rounded-r-md')}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {draft.piramida.map((r, i) => (
                <tr key={r.umur}>
                  <td className="border-b border-line p-3 text-body font-semibold text-fg">{r.umur}</td>
                  {(['laki', 'perempuan'] as const).map((k) => (
                    <td key={k} className="border-b border-line p-3">
                      <input
                        inputMode="numeric"
                        aria-label={`${k} umur ${r.umur}`}
                        className={cellInput}
                        value={r[k]}
                        onChange={(e) => update((d) => ((d.piramida[i][k] = num(e.target.value)), d))}
                      />
                    </td>
                  ))}
                  <td className="border-b border-line p-3 font-display text-h3 text-fg-brand">{r.laki + r.perempuan}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {(tab === 'pendidikan' || tab === 'pekerjaan' || tab === 'agama' || tab === 'perkawinan') && (
          <BarisEditor
            rows={draft[tab]}
            onChange={(rows) => update((d) => ((d[tab] = rows), d))}
          />
        )}

        {tab === 'umum' && (
          <div className="grid gap-4 p-3 md:grid-cols-2">
            <TextField
              label="Tahun data"
              inputMode="numeric"
              value={draft.tahun}
              onChange={(e) => update((d) => ((d.tahun = num(e.target.value)), d))}
            />
            <TextField
              label="Luas wilayah"
              value={draft.ringkasan.luas}
              onChange={(e) => update((d) => ((d.ringkasan.luas = e.target.value), d))}
            />
            <TextField
              label="Keterangan tren jumlah penduduk"
              value={draft.ringkasan.trendPenduduk}
              onChange={(e) => update((d) => ((d.ringkasan.trendPenduduk = e.target.value), d))}
              helper="mis. +12 dari 2025"
            />
            <TextField
              label="Keterangan tren kepala keluarga"
              value={draft.ringkasan.trendKK}
              onChange={(e) => update((d) => ((d.ringkasan.trendKK = e.target.value), d))}
            />
          </div>
        )}

        {tab === 'rt' && (
          <div className="p-3">
            <Button
              variant="secondary"
              size="sm"
              icon={<Plus />}
              onClick={() =>
                update((d) => {
                  d.perRT.push({ label: `RT ${String(d.perRT.length + 1).padStart(2, '0')}`, kk: 0, laki: 0, perempuan: 0 })
                  return d
                })
              }
            >
              Tambah RT
            </Button>
          </div>
        )}
      </div>

      {dirty && (
        <div className="sticky bottom-24 z-20 flex flex-col gap-3 rounded-xl bg-brand-strong px-6 py-4 shadow-raised sm:flex-row sm:items-center sm:justify-between lg:bottom-6 dark:border dark:border-line">
          <span className="flex items-center gap-3 text-body-sm text-fg-on-dark">
            <span className="size-2 rounded-full bg-fg-on-brand-muted" /> Ada perubahan yang belum disimpan
          </span>
          <div className="flex gap-3">
            <Button variant="onDark" size="sm" onClick={() => setDraft(saved)}>
              Batalkan
            </Button>
            <Button size="sm" icon={<Check />} onClick={simpan} className="dark:bg-accent">
              Simpan perubahan
            </Button>
          </div>
        </div>
      )}
      <Toast message={toast} onDone={() => setToast(null)} />
    </AdminPage>
  )
}

function BarisEditor({ rows, onChange }: { rows: Baris[]; onChange: (r: Baris[]) => void }) {
  const total = rows.reduce((s, r) => s + r.jumlah, 0)
  const set = (i: number, patch: Partial<Baris>) => onChange(rows.map((r, j) => (j === i ? { ...r, ...patch } : r)))
  return (
    <div>
      <table className="w-full min-w-[480px] border-separate border-spacing-0 text-left">
        <thead>
          <tr className="text-caption text-fg-secondary">
            <th className="rounded-l-md bg-muted p-3 font-semibold">Keterangan</th>
            <th className="w-[180px] bg-muted p-3 font-semibold">Jumlah</th>
            <th className="w-16 rounded-r-md bg-muted p-3" />
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              <td className="border-b border-line p-3">
                <input aria-label="Keterangan" className={cellInput} value={r.label} onChange={(e) => set(i, { label: e.target.value })} />
              </td>
              <td className="border-b border-line p-3">
                <input
                  inputMode="numeric"
                  aria-label={`Jumlah ${r.label}`}
                  className={cellInput}
                  value={r.jumlah}
                  onChange={(e) => set(i, { jumlah: num(e.target.value) })}
                />
              </td>
              <td className="border-b border-line p-3">
                <IconButton tone="danger" aria-label={`Hapus ${r.label}`} onClick={() => onChange(rows.filter((_, j) => j !== i))}>
                  <Trash2 />
                </IconButton>
              </td>
            </tr>
          ))}
          <tr>
            <td className="p-3 text-body font-semibold text-fg">Total</td>
            <td className="p-3 font-display text-h3 text-fg-brand">{formatNumber(total)}</td>
            <td />
          </tr>
        </tbody>
      </table>
      <div className="p-3">
        <Button variant="secondary" size="sm" icon={<Plus />} onClick={() => onChange([...rows, { label: '', jumlah: 0 }])}>
          Tambah baris
        </Button>
      </div>
    </div>
  )
}
