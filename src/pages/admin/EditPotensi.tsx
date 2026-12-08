import { useState } from 'react'
import { Sparkles } from 'lucide-react'
import { AdminPage } from '../../components/admin/AdminLayout'
import { EditorCard, ListEditor, SaveBar, useDraft } from '../../components/admin/Editor'
import { Dropzone, FotoKecil } from '../../components/admin/Dropzone'
import { TextArea, TextField } from '../../components/ui/Form'
import { Toast } from '../../components/ui/Modal'
import { Button } from '../../components/ui/Button'
import { potensiSusukan } from '../../data/konten'
import { usePotensi } from '../../data/hooks'

export default function EditPotensi() {
  const [pot, setPot] = usePotensi()
  const { draft, ubah, dirty, reset } = useDraft(pot)
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState<string | null>(null)

  const simpan = async () => {
    setSaving(true)
    try {
      await setPot(draft)
      setToast('Potensi disimpan.')
    } catch {
      /* pesan error ditampilkan global */
    } finally {
      setSaving(false)
    }
  }

  const u = draft.unggulan
  return (
    <AdminPage title="Potensi" crumb="Potensi">
      <div className="flex flex-col gap-3 rounded-lg border border-line bg-subtle p-4 sm:flex-row sm:items-center">
        <p className="flex-1 text-body-sm text-fg-secondary">
          Isi otomatis dengan potensi Susukan 1 dari sumber publik: makam &amp; haul Simbah Susuk (unggulan), batik khas Susukan (warisan budaya), yoni Pesanggrahan Handoko, dan talang air peninggalan Belanda. Isi lama (termasuk foto) akan diganti; belum tersimpan sebelum menekan Simpan.
        </p>
        <Button
          variant="secondary"
          icon={<Sparkles />}
          onClick={() => ubah((d) => Object.assign(d, structuredClone(potensiSusukan)))}
        >
          Isi potensi Susukan 1
        </Button>
      </div>
      <EditorCard title="Potensi unggulan" desc="Kartu besar di halaman Potensi & UMKM, juga kartu pertama di Beranda.">
        <div className="grid gap-4 sm:grid-cols-3">
          <TextField label="Kategori" value={u.kategori} onChange={(e) => ubah((d) => (d.unggulan.kategori = e.target.value))} />
          <TextField label="Judul" value={u.judul} onChange={(e) => ubah((d) => (d.unggulan.judul = e.target.value))} helper="mis. Sawah" />
          <TextField
            label="Kata aksen (berwarna)"
            value={u.aksen}
            onChange={(e) => ubah((d) => (d.unggulan.aksen = e.target.value))}
            helper="mis. irigasi"
          />
        </div>
        <TextArea label="Deskripsi" rows={3} value={u.deskripsi} onChange={(e) => ubah((d) => (d.unggulan.deskripsi = e.target.value))} />
        <p className="pt-2 text-body-sm font-medium text-fg">Fakta singkat</p>
        <ListEditor
          items={u.fakta}
          onChange={(v) => ubah((d) => (d.unggulan.fakta = v))}
          blank={() => ({ nilai: '', label: '' })}
          addLabel="Tambah fakta"
          max={4}
          render={(f, set) => (
            <div className="grid gap-3 sm:grid-cols-2">
              <TextField label="Angka" value={f.nilai} onChange={(e) => set({ nilai: e.target.value })} helper="mis. ±40 ha" />
              <TextField label="Keterangan" value={f.label} onChange={(e) => set({ label: e.target.value })} helper="mis. Luas sawah" />
            </div>
          )}
        />
        <Dropzone label="Foto potensi unggulan" value={u.foto} onChange={(v) => ubah((d) => (d.unggulan.foto = v ?? ''))} />
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField
            label="Judul kartu di Beranda"
            value={u.kartuJudul}
            onChange={(e) => ubah((d) => (d.unggulan.kartuJudul = e.target.value))}
          />
          <TextField
            label="Deskripsi kartu di Beranda"
            value={u.kartuDeskripsi}
            onChange={(e) => ubah((d) => (d.unggulan.kartuDeskripsi = e.target.value))}
          />
        </div>
      </EditorCard>

      <EditorCard title="Potensi lainnya" desc="Kartu di bawah potensi unggulan. Dua yang teratas juga tampil di Beranda.">
        <ListEditor
          items={draft.daftar}
          onChange={(v) => ubah((d) => (d.daftar = v))}
          blank={() => ({ judul: '', deskripsi: '', fotoLabel: 'Foto potensi', foto: '' })}
          addLabel="Tambah potensi"
          render={(p, set) => (
            <div className="flex flex-col gap-3">
              <TextField label="Judul" value={p.judul} onChange={(e) => set({ judul: e.target.value, fotoLabel: `Foto ${e.target.value.toLowerCase()}` })} />
              <TextArea label="Deskripsi singkat" rows={2} value={p.deskripsi} onChange={(e) => set({ deskripsi: e.target.value })} />
              <FotoKecil label="Foto" value={p.foto} onChange={(v) => set({ foto: v ?? '' })} />
            </div>
          )}
        />
      </EditorCard>

      <SaveBar dirty={dirty} saving={saving} onSave={simpan} onReset={reset} />
      <Toast message={toast} onDone={() => setToast(null)} />
    </AdminPage>
  )
}
