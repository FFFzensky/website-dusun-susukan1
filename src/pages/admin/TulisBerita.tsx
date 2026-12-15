import { useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { Check, Send, Trash2 } from 'lucide-react'
import { AdminPage } from '../../components/admin/AdminLayout'
import { ConfirmDelete } from '../../components/admin/Confirm'
import { Dropzone, FotoKecil } from '../../components/admin/Dropzone'
import { ListEditor } from '../../components/admin/Editor'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { SelectField, TextArea, TextField } from '../../components/ui/Form'
import { Photo } from '../../components/ui/PhotoPlaceholder'
import { Toast } from '../../components/ui/Modal'
import { glassCard } from '../../components/ui/Cards'
import { kategoriBerita, type Berita, type FotoBerita } from '../../data/content'
import { useSemuaBerita } from '../../data/hooks'
import { newId } from '../../lib/store'
import { cn } from '../../lib/cn'
import { hariIni } from '../../lib/format'

const MAX_JUDUL = 120

function ringkas(isi: string) {
  const first = isi.trim().split(/\n/)[0] ?? ''
  return first.length > 140 ? first.slice(0, 137).trimEnd() + '…' : first
}

export default function TulisBerita() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [berita, setBerita] = useSemuaBerita()
  const existing = id ? berita.find((b) => b.id === id) : undefined

  const [form, setForm] = useState<Berita>(
    () =>
      existing ?? {
        id: newId(),
        judul: '',
        ringkasan: '',
        isi: '',
        kategori: 'Kegiatan',
        tanggal: hariIni(),
        status: 'Draf',
        penulis: 'Admin',
      },
  )
  const [savedAt, setSavedAt] = useState<Date | null>(null)
  const [toast, setToast] = useState<string | null>(null)
  const [hapus, setHapus] = useState(false)
  const [saving, setSaving] = useState(false)
  const [err, setErr] = useState('')

  if (id && !existing && !saving) return <Navigate to="/admin/berita" replace />

  const set = <K extends keyof Berita>(k: K, v: Berita[K]) => setForm((f) => ({ ...f, [k]: v }))

  const save = async (status: Berita['status']) => {
    if (!form.judul.trim()) {
      setErr('Judul berita wajib diisi.')
      return
    }
    setErr('')
    const next: Berita = {
      ...form,
      status,
      ringkasan: form.ringkasan.trim() || ringkas(form.isi),
      galeri: (form.galeri ?? []).filter((g) => g.foto), // baris tanpa foto tidak disimpan
    }
    setSaving(true)
    const ok = await setBerita((prev) => (prev.some((b) => b.id === next.id) ? prev.map((b) => (b.id === next.id ? next : b)) : [next, ...prev]))
    setSaving(false)
    if (!ok) return
    setForm(next)
    setSavedAt(new Date())
    if (status === 'Terbit') {
      setToast('Berita diterbitkan.')
      setTimeout(() => navigate('/admin/berita'), 700)
    } else {
      setToast('Draf disimpan.')
      if (!id) navigate(`/admin/berita/${next.id}`, { replace: true })
    }
  }

  return (
    <AdminPage title={existing ? 'Ubah berita' : 'Tulis berita'} crumb={`Berita  /  ${existing ? 'Ubah' : 'Tulis'}`}>
      <div className="flex flex-col gap-6 xl:flex-row xl:items-start">
        <div className={cn(glassCard, 'flex min-w-0 flex-1 flex-col gap-6 border-line p-6 md:p-8')}>
          <TextField
            label="Judul berita"
            value={form.judul}
            maxLength={MAX_JUDUL}
            onChange={(e) => set('judul', e.target.value)}
            placeholder="Masukkan judul berita"
            helper={`${form.judul.length}/${MAX_JUDUL} karakter`}
            error={err || undefined}
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <SelectField
              label="Kategori"
              options={kategoriBerita}
              value={form.kategori}
              onChange={(e) => set('kategori', e.target.value)}
            />
            <TextField label="Tanggal kegiatan" type="date" value={form.tanggal} onChange={(e) => set('tanggal', e.target.value)} />
          </div>
          <TextArea
            label="Isi berita"
            rows={8}
            value={form.isi}
            onChange={(e) => set('isi', e.target.value)}
            placeholder="Tulis isi berita. Pisahkan paragraf dengan baris kosong."
            helper="Satu baris pendek tanpa titik di akhir otomatis menjadi subjudul."
          />
          <TextField
            label="Ringkasan (opsional)"
            value={form.ringkasan}
            maxLength={160}
            onChange={(e) => set('ringkasan', e.target.value)}
            placeholder="Kosongkan untuk memakai kalimat pertama isi berita"
            helper="Tampil di kartu berita."
          />
          <Dropzone value={form.foto} onChange={(v) => set('foto', v)} />
          {form.foto && (
            <TextField
              label="Keterangan foto utama (opsional)"
              value={form.keteranganFoto ?? ''}
              maxLength={200}
              onChange={(e) => set('keteranganFoto', e.target.value)}
            />
          )}
          <div className="flex flex-col gap-3">
            <div>
              <p className="text-body-sm font-medium text-fg">Foto lainnya (opsional)</p>
              <p className="text-body-sm text-fg-secondary">Tampil di bawah isi berita.</p>
            </div>
            <ListEditor<FotoBerita>
              items={form.galeri ?? []}
              onChange={(v) => set('galeri', v)}
              blank={() => ({ foto: '', keterangan: '' })}
              addLabel="Tambah foto"
              max={10}
              render={(g, ubah) => (
                <div className="flex flex-col gap-3">
                  <FotoKecil label="Foto" value={g.foto} onChange={(v) => ubah({ foto: v ?? '' })} />
                  <TextField label="Keterangan" value={g.keterangan} maxLength={200} onChange={(e) => ubah({ keterangan: e.target.value })} />
                </div>
              )}
            />
          </div>
        </div>

        <div className="flex flex-col gap-6 xl:w-[360px] xl:shrink-0">
          <div className={cn(glassCard, 'flex flex-col gap-4 border-line p-6')}>
            <h3 className="text-h3 text-fg">Terbitkan</h3>
            <div className="flex items-center justify-between text-body-sm">
              <span className="text-fg-secondary">Status</span>
              <Badge tone={form.status === 'Terbit' ? 'lime' : 'neutral'}>{form.status}</Badge>
            </div>
            <div className="flex items-center justify-between text-body-sm">
              <span className="text-fg-secondary">Visibilitas</span>
              <Badge>{form.status === 'Terbit' ? 'Publik' : 'Tersembunyi'}</Badge>
            </div>
            <div className="flex items-center justify-between text-body-sm">
              <span className="text-fg-secondary">Terakhir disimpan</span>
              <span className="text-fg">
                {savedAt ? savedAt.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) : existing ? 'Tersimpan' : 'Belum'}
              </span>
            </div>
            <label className="flex items-center justify-between gap-3 text-body-sm">
              <span className="text-fg-secondary">Jadikan sorotan</span>
              <input
                type="checkbox"
                checked={!!form.sorotan}
                onChange={(e) => set('sorotan', e.target.checked)}
                className="size-4 accent-[var(--color-bg-accent)]"
              />
            </label>
            <Button icon={<Send />} className="w-full" disabled={saving} onClick={() => save('Terbit')}>
              {saving ? 'Menyimpan…' : form.status === 'Terbit' ? 'Simpan & terbitkan' : 'Terbitkan'}
            </Button>
            <Button variant="secondary" icon={<Check />} className="w-full" disabled={saving} onClick={() => save('Draf')}>
              {form.status === 'Terbit' ? 'Jadikan draf' : 'Simpan draf'}
            </Button>
            {existing && (
              <Button variant="danger" size="sm" icon={<Trash2 />} className="self-start" onClick={() => setHapus(true)}>
                Hapus berita
              </Button>
            )}
          </div>

          <div className={cn(glassCard, 'flex flex-col gap-3 border-line p-6')}>
            <h3 className="text-h3 text-fg">Pratinjau kartu</h3>
            <Photo src={form.foto} label="Foto utama" className="h-[180px] w-full" />
            <Badge className="self-start">{form.kategori}</Badge>
            <p className="text-body font-semibold text-fg">{form.judul || 'Judul berita'}</p>
          </div>

          <div className="flex flex-col gap-2 rounded-xl bg-accent-soft p-6">
            <p className="flex items-baseline gap-2">
              <span className="text-body font-semibold text-fg">Tips</span>
              <span className="font-display text-[24px] leading-[28px] font-bold tracking-[-0.48px] text-fg-brand">menulis</span>
            </p>
            <p className="text-body-sm text-fg-secondary">
              Tulis siapa, apa, kapan, dan di mana di paragraf pertama. Gunakan foto asli kegiatan.
            </p>
          </div>
        </div>
      </div>

      <ConfirmDelete
        open={hapus}
        name={form.judul}
        onCancel={() => setHapus(false)}
        onConfirm={async () => {
          setHapus(false)
          setSaving(true)
          const ok = await setBerita((prev) => prev.filter((b) => b.id !== form.id))
          setSaving(false)
          if (ok) navigate('/admin/berita', { replace: true })
        }}
      />
      <Toast message={toast} onDone={() => setToast(null)} />
    </AdminPage>
  )
}
