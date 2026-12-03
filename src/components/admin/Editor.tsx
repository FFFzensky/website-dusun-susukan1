import { useState, type ReactNode } from 'react'
import { ArrowDown, ArrowUp, Check, Plus, Trash2 } from 'lucide-react'
import { Button, IconButton } from '../ui/Button'
import { glassCard } from '../ui/Cards'
import { cn } from '../../lib/cn'
import { sama } from '../../lib/sama'

/** Kartu bagian form di halaman admin. */
export function EditorCard({ title, desc, children, className }: { title: string; desc?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={cn(glassCard, 'flex flex-col gap-5 border-line p-5 md:p-8', className)}>
      <div className="flex flex-col gap-1">
        <h2 className="text-h3 text-fg">{title}</h2>
        {desc && <p className="text-body-sm text-fg-secondary">{desc}</p>}
      </div>
      {children}
    </section>
  )
}

/**
 * Draf lokal dari data di database. Perubahan baru dikirim saat "Simpan" ditekan.
 * Kalau data di database berubah (mis. admin lain menyimpan) dan draf belum disentuh,
 * draf ikut diperbarui.
 */
export function useDraft<T>(value: T) {
  const [draft, setDraft] = useState(value)
  const [asal, setAsal] = useState(value)
  const dirty = !sama(draft, value)
  if (asal !== value && (!dirty || sama(draft, asal))) {
    setAsal(value)
    if (dirty) setDraft(value)
  }
  const ubah = (fn: (d: T) => void) =>
    setDraft((d) => {
      const c = structuredClone(d)
      fn(c)
      return c
    })
  return { draft, setDraft, ubah, dirty, reset: () => setDraft(value) }
}

/** Bar mengambang "Ada perubahan yang belum disimpan". */
export function SaveBar({
  dirty,
  saving,
  onSave,
  onReset,
}: {
  dirty: boolean
  saving?: boolean
  onSave: () => void
  onReset: () => void
}) {
  if (!dirty) return null
  return (
    <div className="sticky bottom-24 z-20 flex flex-col gap-3 rounded-xl bg-brand-strong px-6 py-4 shadow-raised sm:flex-row sm:items-center sm:justify-between lg:bottom-6 dark:border dark:border-line">
      <span className="flex items-center gap-3 text-body-sm text-fg-on-dark">
        <span className="size-2 rounded-full bg-fg-on-brand-muted" /> Ada perubahan yang belum disimpan
      </span>
      <div className="flex gap-3">
        <Button variant="onDark" size="sm" onClick={onReset} disabled={saving}>
          Batalkan
        </Button>
        <Button size="sm" icon={<Check />} onClick={onSave} disabled={saving}>
          {saving ? 'Menyimpan…' : 'Simpan perubahan'}
        </Button>
      </div>
    </div>
  )
}

/** Daftar item yang bisa ditambah, dihapus, dan diurutkan. */
export function ListEditor<T>({
  items,
  onChange,
  blank,
  addLabel = 'Tambah',
  render,
  max,
  min = 0,
  itemLabel,
}: {
  items: T[]
  onChange: (items: T[]) => void
  blank: () => T
  addLabel?: string
  render: (item: T, set: (patch: Partial<T>) => void, index: number) => ReactNode
  max?: number
  min?: number
  itemLabel?: (item: T, index: number) => string
}) {
  const pindah = (i: number, d: number) => {
    const j = i + d
    if (j < 0 || j >= items.length) return
    const next = [...items]
    ;[next[i], next[j]] = [next[j], next[i]]
    onChange(next)
  }
  return (
    <div className="flex flex-col gap-3">
      {items.map((item, i) => (
        <div key={i} className="flex flex-col gap-3 rounded-lg border border-line bg-subtle p-4 sm:flex-row sm:items-start">
          <div className="flex min-w-0 flex-1 flex-col gap-3">
            {itemLabel && <p className="text-caption text-fg-secondary">{itemLabel(item, i)}</p>}
            {render(item, (patch) => onChange(items.map((x, k) => (k === i ? { ...x, ...patch } : x))), i)}
          </div>
          <div className="flex shrink-0 gap-2 sm:flex-col">
            <IconButton aria-label="Naikkan" title="Naikkan" disabled={i === 0} onClick={() => pindah(i, -1)} className="disabled:opacity-30">
              <ArrowUp />
            </IconButton>
            <IconButton
              aria-label="Turunkan"
              title="Turunkan"
              disabled={i === items.length - 1}
              onClick={() => pindah(i, 1)}
              className="disabled:opacity-30"
            >
              <ArrowDown />
            </IconButton>
            <IconButton
              tone="danger"
              aria-label="Hapus"
              title="Hapus"
              disabled={items.length <= min}
              onClick={() => onChange(items.filter((_, k) => k !== i))}
              className="disabled:opacity-30"
            >
              <Trash2 />
            </IconButton>
          </div>
        </div>
      ))}
      {(max === undefined || items.length < max) && (
        <Button variant="secondary" size="sm" icon={<Plus />} className="self-start" onClick={() => onChange([...items, blank()])}>
          {addLabel}
        </Button>
      )}
    </div>
  )
}
