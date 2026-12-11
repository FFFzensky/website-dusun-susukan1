import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Eye, Pencil, Plus, Trash2 } from 'lucide-react'
import { AdminPage } from '../../components/admin/AdminLayout'
import { ConfirmDelete } from '../../components/admin/Confirm'
import { Badge } from '../../components/ui/Badge'
import { ButtonLink, IconButton } from '../../components/ui/Button'
import { SearchInput } from '../../components/ui/Form'
import { Photo } from '../../components/ui/PhotoPlaceholder'
import { Tabs } from '../../components/ui/Tabs'
import { glassCard } from '../../components/ui/Cards'
import { kategoriBerita, type Berita } from '../../data/content'
import { useSemuaBerita } from '../../data/hooks'
import { cn } from '../../lib/cn'
import { formatTanggal } from '../../lib/format'

const PER_PAGE = 6
type Filter = 'semua' | 'Terbit' | 'Draf'

export const linkIconBtn =
  'flex size-11 shrink-0 items-center justify-center rounded-md border border-line bg-glass text-fg transition hover:bg-subtle [&_svg]:size-[18px]'

export default function KelolaBerita() {
  const [berita, setBerita] = useSemuaBerita()
  const [params] = useSearchParams()
  const [filter, setFilter] = useState<Filter>('semua')
  const [kat, setKat] = useState('Semua kategori')
  const cari = params.get('q') ?? ''
  const [q, setQ] = useState(cari)
  const [asal, setAsal] = useState(cari)
  if (asal !== cari) {
    // Pencarian baru dari kotak "Cari berita" di bagian atas
    setAsal(cari)
    setQ(cari)
  }
  const [page, setPage] = useState(1)
  const [hapus, setHapus] = useState<Berita | null>(null)

  const counts = {
    semua: berita.length,
    Terbit: berita.filter((b) => b.status === 'Terbit').length,
    Draf: berita.filter((b) => b.status === 'Draf').length,
  }

  const list = useMemo(() => {
    const s = q.trim().toLowerCase()
    return [...berita]
      .sort((a, b) => b.tanggal.localeCompare(a.tanggal))
      .filter(
        (b) =>
          (filter === 'semua' || b.status === filter) &&
          (kat === 'Semua kategori' || b.kategori === kat) &&
          (!s || `${b.judul} ${b.ringkasan}`.toLowerCase().includes(s)),
      )
  }, [berita, filter, kat, q])

  const pages = Math.max(1, Math.ceil(list.length / PER_PAGE))
  const cur = Math.min(page, pages)
  const shown = list.slice((cur - 1) * PER_PAGE, cur * PER_PAGE)

  return (
    <AdminPage title="Berita">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <Tabs<Filter>
          label="Status berita"
          items={[
            { value: 'semua', label: `Semua (${counts.semua})` },
            { value: 'Terbit', label: `Terbit (${counts.Terbit})` },
            { value: 'Draf', label: `Draf (${counts.Draf})` },
          ]}
          value={filter}
          onChange={(v) => {
            setFilter(v)
            setPage(1)
          }}
        />
        <div className="flex flex-wrap items-center gap-3">
          <SearchInput
            className="w-full py-2 sm:w-[280px]"
            placeholder="Cari judul berita…"
            aria-label="Cari judul berita"
            value={q}
            onChange={(e) => {
              setQ(e.target.value)
              setPage(1)
            }}
          />
          <select
            aria-label="Filter kategori"
            value={kat}
            onChange={(e) => {
              setKat(e.target.value)
              setPage(1)
            }}
            className="min-h-11 rounded-md border border-line bg-glass px-4 py-2 text-body-sm font-medium text-fg outline-none focus:border-line-brand"
          >
            {['Semua kategori', ...kategoriBerita].map((k) => (
              <option key={k}>{k}</option>
            ))}
          </select>
          <ButtonLink to="/admin/berita/tulis" size="sm" icon={<Plus />}>
            Tulis berita
          </ButtonLink>
        </div>
      </div>

      <div className={cn(glassCard, 'flex flex-col gap-1 border-line p-3')}>
        <div className="hidden items-center gap-4 rounded-md bg-muted p-3 text-caption text-fg-secondary lg:flex">
          <span className="flex-1">Judul</span>
          <span className="w-[130px]">Kategori</span>
          <span className="w-[130px]">Penulis</span>
          <span className="w-[110px]">Tanggal</span>
          <span className="w-[100px]">Status</span>
          <span className="w-[136px]">Aksi</span>
        </div>

        {shown.length === 0 && (
          <p className="p-10 text-center text-body text-fg-secondary">Tidak ada berita yang cocok.</p>
        )}

        {shown.map((b) => (
          <div key={b.id} className="flex flex-wrap items-center gap-x-4 gap-y-3 border-b border-line p-3 lg:flex-nowrap">
            <div className="flex min-w-0 basis-full items-center gap-3 lg:flex-1 lg:basis-auto">
              <Photo src={b.foto} rounded="rounded-md" showIcon={false} className="h-12 w-16 shrink-0" />
              <div className="flex min-w-0 flex-col text-body-sm">
                <span className="truncate font-medium text-fg">{b.judul}</span>
                <span className="truncate text-fg-secondary">{b.ringkasan}</span>
              </div>
            </div>
            <span className="lg:w-[130px]">
              <Badge tone="neutral" dot={false}>
                {b.kategori}
              </Badge>
            </span>
            <span className="hidden w-[130px] truncate text-body-sm text-fg lg:block">{b.penulis}</span>
            <span className="text-body-sm text-fg-secondary lg:w-[110px]">
              {b.status === 'Terbit' ? formatTanggal(b.tanggal) : 'Belum terbit'}
            </span>
            <span className="lg:w-[100px]">
              <Badge tone={b.status === 'Terbit' ? 'lime' : 'neutral'}>{b.status}</Badge>
            </span>
            <span className="ml-auto flex gap-2 lg:ml-0 lg:w-[136px]">
              {b.status === 'Terbit' ? (
                <Link to={`/kabar/${b.id}`} target="_blank" aria-label={`Lihat ${b.judul}`} className={linkIconBtn}>
                  <Eye />
                </Link>
              ) : (
                <span className={cn(linkIconBtn, 'opacity-40')} title="Draf belum tampil di website">
                  <Eye />
                </span>
              )}
              <Link to={`/admin/berita/${b.id}`} aria-label={`Ubah ${b.judul}`} className={linkIconBtn}>
                <Pencil />
              </Link>
              <IconButton tone="danger" aria-label={`Hapus ${b.judul}`} onClick={() => setHapus(b)}>
                <Trash2 />
              </IconButton>
            </span>
          </div>
        ))}

        <div className="flex flex-col gap-3 p-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-body-sm text-fg-secondary">
            {list.length === 0
              ? 'Tidak ada berita'
              : `Menampilkan ${(cur - 1) * PER_PAGE + 1}–${Math.min(cur * PER_PAGE, list.length)} dari ${list.length} berita`}
          </p>
          {pages > 1 && (
            <div className="flex gap-1">
              {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setPage(n)}
                  aria-current={n === cur ? 'page' : undefined}
                  className={cn(
                    'min-h-10 rounded-[8px] border px-4 py-2 text-body-sm font-semibold',
                    n === cur ? 'border-line bg-glass text-fg shadow-panel' : 'border-transparent text-fg-secondary hover:text-fg',
                  )}
                >
                  {n}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <ConfirmDelete
        open={!!hapus}
        name={hapus?.judul ?? ''}
        onCancel={() => setHapus(null)}
        onConfirm={() => {
          setBerita((prev) => prev.filter((x) => x.id !== hapus?.id))
          setHapus(null)
        }}
      />
    </AdminPage>
  )
}
