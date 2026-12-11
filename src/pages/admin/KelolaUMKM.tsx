import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ExternalLink, Eye, EyeOff, Pencil, Plus, Trash2 } from 'lucide-react'
import { AdminPage } from '../../components/admin/AdminLayout'
import { ConfirmDelete } from '../../components/admin/Confirm'
import { Dropzone } from '../../components/admin/Dropzone'
import { Badge } from '../../components/ui/Badge'
import { Button, IconButton } from '../../components/ui/Button'
import { SearchInput, TextField } from '../../components/ui/Form'
import { Modal, Toast } from '../../components/ui/Modal'
import { Photo } from '../../components/ui/PhotoPlaceholder'
import { glassCard } from '../../components/ui/Cards'
import type { Produk } from '../../data/content'
import { usePendaftaran, usePeta, useProduk } from '../../data/hooks'
import { kategoriUmkm } from '../../data/konten'
import { PilihLokasi } from '../../components/admin/PilihLokasi'
import { newId } from '../../lib/store'
import { cn } from '../../lib/cn'

const kosong = (): Produk => ({
  id: newId(),
  nama: '',
  gmaps: '',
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
  const [q, setQ] = useState('')
  // ?baru=1 (dari tombol "Tambah UMKM" di Dasbor) langsung membuka form kosong
  const [edit, setEdit] = useState<Produk | null>(() => (params.get('baru') ? kosong() : null))
  const [hapus, setHapus] = useState<Produk | null>(null)
  const [toast, setToast] = useState<string | null>(null)

  useEffect(() => {
    if (params.get('baru')) setParams({}, { replace: true })
  }, [params, setParams])

  const list = useMemo(() => {
    const s = q.trim().toLowerCase()
    return produk.filter((p) => !s || p.nama.toLowerCase().includes(s))
  }, [produk, q])

  const simpan = async (p: Produk) => {
    const ok = await setProduk((prev) => (prev.some((x) => x.id === p.id) ? prev.map((x) => (x.id === p.id ? p : x)) : [p, ...prev]))
    if (!ok) return
    setEdit(null)
    setToast('UMKM disimpan.')
  }

  return (
    <AdminPage title="UMKM">
      {daftar.length > 0 && (
        <Link
          to="/admin/pesan#pendaftaran"
          className="flex items-center justify-between gap-4 rounded-lg border border-line-glass bg-accent-soft px-5 py-4 text-body-sm text-fg"
        >
          <span>
            Ada <b>{daftar.length}</b> pendaftaran usaha baru dari warga.
          </span>
          <span className="font-semibold text-fg-brand">Lihat pendaftaran</span>
        </Link>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-body-sm text-fg-secondary">{produk.length} UMKM terdaftar</p>
        <div className="flex flex-wrap items-center gap-3">
          <SearchInput
            className="w-full py-2 sm:w-[260px]"
            placeholder="Cari toko / UMKM…"
            aria-label="Cari toko atau UMKM"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          <Button size="sm" icon={<Plus />} onClick={() => setEdit(kosong())}>
            Tambah UMKM
          </Button>
        </div>
      </div>

      {list.length === 0 ? (
        <p className="rounded-xl border border-dashed border-line p-10 text-center text-body text-fg-secondary">
          Belum ada UMKM di sini.
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 md:gap-6 xl:grid-cols-4">
          {list.map((p) => (
            <div key={p.id} className={cn(glassCard, 'flex flex-col gap-3 border-line p-2')}>
              <Photo src={p.foto} label="Foto UMKM" className={cn('h-40 w-full', !p.aktif && 'opacity-45')} />
              <div className={cn('flex items-start gap-3 px-3', !p.aktif && 'opacity-60')}>
                <div className="flex min-w-0 flex-1 flex-col gap-1">
                  <p className="text-body font-semibold text-fg">{p.nama}</p>
                  {p.gmaps ? (
                    <a
                      href={p.gmaps}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-body-sm text-fg-brand hover:underline"
                    >
                      Lokasi Google Maps <ExternalLink className="size-3.5" aria-hidden />
                    </a>
                  ) : (
                    <span className="text-body-sm text-fg-danger">Link Maps belum diisi</span>
                  )}
                </div>
              </div>
              <div className="flex flex-wrap gap-2 px-3">
                <StatusBadge p={p} />
                {p.lat != null && p.lng != null && <Badge tone="neutral">Ada di peta</Badge>}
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
  const [peta] = usePeta()
  const [semua] = useProduk()
  // Patokan: tempat di peta + UMKM lain yang sudah punya penanda
  const lain = [
    ...peta.titik,
    ...semua
      .filter((o) => o.id !== p.id && o.lat != null && o.lng != null)
      .map((o) => ({ nama: o.nama, kategori: kategoriUmkm, lat: o.lat as number, lng: o.lng as number })),
  ]
  const [saving, setSaving] = useState(false)
  const set = <K extends keyof Produk>(k: K, v: Produk[K]) => setP((x) => ({ ...x, [k]: v }))
  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setSaving(true)
    await onSave({ ...p, nama: p.nama.trim(), gmaps: (p.gmaps ?? '').trim() })
    setSaving(false)
  }
  return (
    <Modal open onClose={onClose} title={value.nama ? 'Ubah UMKM' : 'Tambah UMKM'}>
      <form onSubmit={submit} className="flex flex-col gap-4">
        <TextField label="Nama toko / UMKM" required value={p.nama} onChange={(e) => set('nama', e.target.value)} placeholder="mis. Warung Bu Sri" />
        <TextField
          label="Link lokasi Google Maps"
          type="url"
          value={p.gmaps ?? ''}
          onChange={(e) => set('gmaps', e.target.value)}
          placeholder="https://maps.app.goo.gl/…"
          helper="Buka Google Maps, tekan lama lokasi toko → Bagikan → Salin link."
        />
        <Dropzone label="Foto toko / produk" value={p.foto} onChange={(v) => set('foto', v)} />
        <div className="flex flex-col gap-1">
          <p className="text-body-sm font-medium text-fg">Penanda di peta dusun (opsional)</p>
          <PilihLokasi
            value={p.lat != null && p.lng != null ? { lat: p.lat, lng: p.lng } : undefined}
            kategori={kategoriUmkm}
            lain={lain}
            onPilih={(l) =>
              setP((v) => ({
                ...v,
                lat: l.lat,
                lng: l.lng,
                // Toko yang diklik di Google Maps: nama & link ikut terisi
                ...(l.gmaps ? { gmaps: l.gmaps } : {}),
                ...(l.nama && !v.nama.trim() ? { nama: l.nama } : {}),
              }))
            }
            onHapus={() => setP((v) => ({ ...v, lat: undefined, lng: undefined }))}
          />
        </div>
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
