import { formatNumber } from '../../lib/format'
import type { Baris } from '../../data/penduduk'

/** Bar chart vertikal: batang tertinggi diberi warna penuh, sisanya 40%. */
export function ColumnChart({ data, height = 240 }: { data: Baris[]; height?: number }) {
  const max = Math.max(1, ...data.map((d) => d.jumlah))
  return (
    <div className="flex items-end justify-between gap-3 pt-4 md:gap-8" style={{ height: height + 72 }}>
      {data.map((d) => {
        const top = d.jumlah === max
        return (
          <div key={d.label} className="flex min-w-0 flex-1 flex-col items-center gap-2">
            <span className="text-body font-semibold text-fg">{formatNumber(d.jumlah)}</span>
            <div
              className={top ? 'w-full rounded-t-[14px] rounded-b-[4px] bg-accent' : 'w-full rounded-t-[14px] rounded-b-[4px] bg-fg-brand opacity-40'}
              style={{ height: Math.max(4, (d.jumlah / max) * height) }}
              title={`${d.label}: ${d.jumlah}`}
            />
            <span className="truncate text-body-sm text-fg-secondary">{d.label}</span>
          </div>
        )
      })}
    </div>
  )
}

/** Piramida penduduk: laki-laki ke kiri, perempuan ke kanan. */
export function PyramidChart({ data }: { data: { umur: string; laki: number; perempuan: number }[] }) {
  const max = Math.max(1, ...data.flatMap((d) => [d.laki, d.perempuan]))
  return (
    <div className="flex flex-col gap-6">
      <div className="flex gap-4 text-body-sm text-fg-secondary">
        <span className="flex items-center gap-2">
          <span className="size-3 rounded-[3px] bg-fg-brand opacity-40" /> Laki-laki
        </span>
        <span className="flex items-center gap-2">
          <span className="size-3 rounded-[3px] bg-accent" /> Perempuan
        </span>
      </div>
      <div className="flex flex-col gap-2">
        {data.map((d) => (
          <div key={d.umur} className="grid grid-cols-[1fr_56px_1fr] items-center gap-3">
            <div className="flex items-center justify-end gap-2">
              <span className="text-body-sm text-fg-secondary">{d.laki}</span>
              <span
                className="h-4 rounded-l-[8px] rounded-r-[2px] bg-fg-brand opacity-40"
                style={{ width: `${(d.laki / max) * 80}%` }}
              />
            </div>
            <span className="text-center text-body-sm font-medium text-fg">{d.umur}</span>
            <div className="flex items-center gap-2">
              <span
                className="h-4 rounded-l-[2px] rounded-r-[8px] bg-accent"
                style={{ width: `${(d.perempuan / max) * 80}%` }}
              />
              <span className="text-body-sm text-fg-secondary">{d.perempuan}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

/** Bar horizontal dengan track. */
export function BarList({ data }: { data: Baris[] }) {
  const max = Math.max(1, ...data.map((d) => d.jumlah))
  return (
    <div className="flex flex-col gap-6">
      {data.map((d) => {
        const top = d.jumlah === max
        return (
          <div key={d.label} className="flex items-center gap-4">
            <span className="w-[120px] shrink-0 text-body-sm text-fg md:w-[150px]">{d.label}</span>
            <div className="relative h-3 flex-1 overflow-hidden rounded-[6px] bg-muted">
              <div
                className={top ? 'h-3 rounded-[6px] bg-accent' : 'h-3 rounded-[6px] bg-fg-brand opacity-45'}
                style={{ width: `${(d.jumlah / max) * 100}%` }}
              />
            </div>
            <span className="w-10 shrink-0 text-right text-body-sm font-medium text-fg">{formatNumber(d.jumlah)}</span>
          </div>
        )
      })}
    </div>
  )
}

/** Tabel 2 kolom (label – jumlah). */
export function DataTable({ data, head }: { data: Baris[]; head: [string, string] }) {
  const total = data.reduce((s, d) => s + d.jumlah, 0) || 1
  return (
    <div className="flex flex-col">
      <div className="flex justify-between rounded-md bg-muted px-4 py-3 text-caption text-fg-secondary">
        <span>{head[0]}</span>
        <span>{head[1]}</span>
      </div>
      {data.map((d) => (
        <div key={d.label} className="flex justify-between gap-4 border-b border-line px-4 py-3 text-body text-fg">
          <span>{d.label}</span>
          <span className="flex gap-3">
            <span className="text-body-sm text-fg-secondary">{((d.jumlah / total) * 100).toFixed(1).replace('.', ',')}%</span>
            <span className="w-12 text-right font-semibold">{formatNumber(d.jumlah)}</span>
          </span>
        </div>
      ))}
    </div>
  )
}
