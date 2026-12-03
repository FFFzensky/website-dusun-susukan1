import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Eye, EyeOff, Pencil, Plus, Trash2 } from 'lucide-react'
import { AdminPage } from '../../components/admin/AdminLayout'
import { ConfirmDelete } from '../../components/admin/Confirm'
import { Dropzone } from '../../components/admin/Dropzone'
import { Badge } from '../../components/ui/Badge'
import { Button, IconButton } from '../../components/ui/Button'
import { SearchInput, SelectField, TextArea, TextField } from '../../components/ui/Form'
import { Modal, Toast } from '../../components/ui/Modal'
import { Photo } from '../../components/ui/PhotoPlaceholder'
import { Tabs } from '../../components/ui/Tabs'
import { glassCard } from '../../components/ui/Cards'
import { kategoriProduk, type Produk } from '../../data/content'
import { usePendaftaran, useProduk } from '../../data/hooks'
import { newId } from '../../lib/store'
import { cn } from '../../lib/cn'
import { formatRupiah } from '../../lib/format'

const kosong = (): Produk => ({
  id: newId(),
  nama: '',
  kategori: 'Makanan',
  pemilik: '',
  rt: 'RT 01',
  harga: 0,
  whatsapp: '',
  deskripsi: '',
  aktif: true,
})

function StatusBadge({ p }: { p: Produk }) {
  if (p.menunggu) return <Badge tone="neutral">Menunggu</Badge>
  return p.aktif ? <Badge>Tampil</Badge> : <Badge tone="danger">Sembunyi</Badge>
}

export default function KelolaUMKM() {
  const [produk, setProduk] = useProduk()
  const [daftar] = usePendaftaran()
  const [params, setParams] = useSearchParams()
  const [kat, setKat] = useState('Semua')
  const [q, setQ] = useState('')
  // ?baru=1 (dari tombol "Tambah produk" di Dasbor) langsung membuka form kosong
  const [edit, setEdit] = useState<Produk | null>(() => (params.get('baru') ? kosong() : null))
  const [hapus, setHapus] = useState<Produk | null>(null)
  const [toast, setToast] = useState<string | null>(null)

  useEffect(() => {
    if (params.get('baru')) setParams({}, { replace: true })
  }, [params, setParams])

  const list = useMemo(() => {
    const s = q.trim().toLowerCase()
    return produk.filter(
      (p) => (kat === 'Semua' || p.kategori === kat) && (!s || `${p.nama} ${p.pemilik}`.toLowerCase().includes(s)),
    )
  }, [produk, kat, q])

  const simpan = async (p: Produk) => {
    const ok = await setProduk((prev) => (prev.some((x) => x.id === p.id) ? prev.map((x) => (x.id === p.id ? p : x)) : [p, ...prev]))
    if (!ok) return
    setEdit(null)
    setToast('Produk disimpan.')
  }

  return (
    <AdminPage title="Produk UMKM">
      {daftar.length > 0 && (
        <Link
          to="/admin/pesan#pendaftaran"
          className="flex items-center justify-between gap-4 rounded-lg border border-line-glass bg-accent-soft px-5 py-4 text-body-sm text-fg"
        >
          <span>
            Ada <b>{daftar.length}</b> pendaftaran usaha baru dari warga.
          </span>
          <span className="font-medium text-fg-brand">Lihat →</span>
        </Link>
      )}

      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <Tabs
          label="Kategori produk"
          items={[{ value: 'Semua', label: `Semua (${produk.length})` }, ...kategoriProduk.map((k) => ({ value: k as string, label: k }))]}
          value={kat}
          onChange={setKat}
        />
        <div className="flex flex-wrap items-center gap-3">
          <SearchInput
            className="w-full py-2 sm:w-[260px]"
            placeholder="Cari produk atau pemilik…"
            aria-label="Cari produk atau pemilik"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          <Button size="sm" icon={<Plus />} onClick={() => setEdit(kosong())}>
            Tambah produk
          </Button>
        </div>
      </div>

      {list.length === 0 ? (
        <p className="rounded-xl border border-dashed border-line p-10 text-center text-body text-fg-secondary">
          Belum ada produk di sini.
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 md:gap-6 xl:grid-cols-4">
          {list.map((p) => (
            <div key={p.id} className={cn(glassCard, 'flex flex-col gap-3 border-line p-2')}>
              <Photo src={p.foto} label="Foto produk" className={cn('h-40 w-full', !p.aktif && 'opacity-45')} />
              <div className="flex flex-col gap-1 px-3 py-1">
                <p className="text-body font-semibold text-fg">{p.nama}</p>
                <p className="text-body-sm text-fg-secondary">
                  {p.rt} · {p.pemilik}
                </p>
                <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
                  <p className="text-h3 text-fg">
                    {p.hargaMulai && <span className="text-body-sm font-medium">Mulai </span>}
                    {formatRupiah(p.harga)}
                  </p>
                  <StatusBadge p={p} />
                </div>
              </div>
              <div className="flex gap-2 border-t border-line px-3 py-2">
                <Button variant="secondary" size="sm" icon={<Pencil />} className="flex-1" onClick={() => setEdit(p)}>
                  Ubah
                </Button>
                <IconButton
                  aria-label={p.aktif ? `Sembunyikan ${p.nama}` : `Tampilkan ${p.nama}`}
                  title={p.aktif ? 'Sembunyikan dari website' : 'Tampilkan di website'}
                  onClick={() =>
                    setProduk((prev) => prev.map((x) => (x.id === p.id ? { ...x, aktif: !x.aktif, menunggu: false } : x)))
                  }
                >
                  {p.aktif ? <Eye className="text-icon-brand" /> : <EyeOff />}
                </IconButton>
                <IconButton tone="danger" aria-label={`Hapus ${p.nama}`} onClick={() => setHapus(p)}>
                  <Trash2 />
                </IconButton>
              </div>
            </div>
          ))}
        </div>
      )}

      {edit && <ProdukForm key={edit.id} value={edit} onClose={() => setEdit(null)} onSave={simpan} />}

      <ConfirmDelete
        open={!!hapus}
        name={hapus?.nama ?? ''}
        onCancel={() => setHapus(null)}
        onConfirm={() => {
          setProduk((prev) => prev.filter((x) => x.id !== hapus?.id))
          setHapus(null)
        }}
      />
      <Toast message={toast} onDone={() => setToast(null)} />
    </AdminPage>
  )
}

function ProdukForm({ value, onClose, onSave }: { value: Produk; onClose: () => void; onSave: (p: Produk) => Promise<void> }) {
  const [p, setP] = useState(value)
  const [saving, setSaving] = useState(false)
  const set = <K extends keyof Produk>(k: K, v: Produk[K]) => setP((x) => ({ ...x, [k]: v }))
  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setSaving(true)
    await onSave({ ...p, nama: p.nama.trim(), pemilik: p.pemilik.trim() })
    setSaving(false)
  }
  return (
    <Modal open onClose={onClose} title={value.nama ? 'Ubah produk' : 'Tambah produk'}>
      <form onSubmit={submit} className="flex flex-col gap-4">
        <TextField label="Nama produk" required value={p.nama} onChange={(e) => set('nama', e.target.value)} placeholder="mis. Keripik singkong" />
        <div className="grid gap-4 sm:grid-cols-2">
          <SelectField label="Kategori" options={kategoriProduk} value={p.kategori} onChange={(e) => set('kategori', e.target.value)} />
          <TextField label="RT" required value={p.rt} onChange={(e) => set('rt', e.target.value)} placeholder="RT 01" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField label="Nama pemilik" required value={p.pemilik} onChange={(e) => set('pemilik', e.target.value)} />
          <TextField
            label="Nomor WhatsApp"
            inputMode="tel"
            value={p.whatsapp}
            onChange={(e) => set('whatsapp', e.target.value)}
            placeholder="08xx-xxxx-xxxx"
          />
        </div>
        <div className="grid items-end gap-4 sm:grid-cols-2">
          <TextField
            label="Harga (Rp)"
            type="number"
            min={0}
            step={500}
            required
            value={p.harga || ''}
            onChange={(e) => set('harga', Number(e.target.value))}
          />
          <label className="flex items-center gap-2 pb-3 text-body-sm text-fg">
            <input type="checkbox" checked={!!p.hargaMulai} onChange={(e) => set('hargaMulai', e.target.checked)} className="size-4 accent-[var(--color-bg-accent)]" />
            Tampilkan “Mulai …” (untuk jasa)
          </label>
        </div>
        <TextArea label="Deskripsi (opsional)" rows={3} value={p.deskripsi} onChange={(e) => set('deskripsi', e.target.value)} />
        <Dropzone label="Foto produk" value={p.foto} onChange={(v) => set('foto', v)} />
        <label className="flex items-center gap-2 text-body-sm text-fg">
          <input
            type="checkbox"
            checked={p.aktif}
            onChange={(e) => setP((x) => ({ ...x, aktif: e.target.checked, menunggu: false }))}
            className="size-4 accent-[var(--color-bg-accent)]"
          />
          Tampilkan di website
        </label>
        <div className="flex justify-end gap-3 pt-2">
          <Button type="button" variant="secondary" onClick={onClose}>
            Batal
          </Button>
          <Button type="submit" disabled={saving}>
            {saving ? 'Menyimpan…' : 'Simpan'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}
