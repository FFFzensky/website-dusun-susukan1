import { useState } from 'react'
import { AdminPage } from '../../components/admin/AdminLayout'
import { EditorCard, ListEditor, SaveBar, useDraft } from '../../components/admin/Editor'
import { FotoKecil } from '../../components/admin/Dropzone'
import { SelectField, TextField } from '../../components/ui/Form'
import { Toast } from '../../components/ui/Modal'
import { kategoriBerita } from '../../data/content'
import { useKegiatan } from '../../data/hooks'
import { hariIni } from '../../lib/format'

export default function EditGaleri() {
  const [keg, setKeg] = useKegiatan()
  const { draft, ubah, dirty, reset } = useDraft(keg)
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState<string | null>(null)

  const simpan = async () => {
    setSaving(true)
    try {
      // Agenda diurutkan dari tanggal terdekat
      await setKeg({ ...draft, agenda: [...draft.agenda].sort((a, b) => a.tanggal.localeCompare(b.tanggal)) })
      setToast('Galeri & agenda disimpan.')
    } catch {
      /* pesan error ditampilkan global */
    } finally {
      setSaving(false)
    }
  }

  return (
    <AdminPage title="Galeri & agenda" crumb="Galeri">
      <EditorCard title="Galeri Beranda" desc="Empat foto di bagian “Momen di Susukan”. Foto pertama tampil paling besar.">
        <div className="grid gap-4 md:grid-cols-2">
          {draft.galeriBeranda.map((g, i) => (
            <div key={i} className="flex flex-col gap-3 rounded-lg border border-line bg-subtle p-4">
              <p className="text-caption text-fg-secondary">Foto {i + 1}</p>
              <TextField label="Keterangan" value={g.label} onChange={(e) => ubah((d) => (d.galeriBeranda[i].label = e.target.value))} />
              <FotoKecil label="Foto" value={g.foto} onChange={(v) => ubah((d) => (d.galeriBeranda[i].foto = v ?? ''))} />
            </div>
          ))}
        </div>
      </EditorCard>

      <EditorCard
        title="Album foto"
        desc="Tampil di halaman Kabar Dusun. Isi link album (mis. Google Photos/Drive) agar pengunjung bisa melihat semua foto."
      >
        <ListEditor
          items={draft.album}
          onChange={(v) => ubah((d) => (d.album = v))}
          blank={() => ({ judul: '', jumlah: 0, sampul: '', link: '' })}
          addLabel="Tambah album"
          render={(a, set) => (
            <div className="flex flex-col gap-3">
              <div className="grid gap-3 sm:grid-cols-[1fr_140px]">
                <TextField label="Judul album" value={a.judul} onChange={(e) => set({ judul: e.target.value })} />
                <TextField
                  label="Jumlah foto"
                  inputMode="numeric"
                  value={a.jumlah || ''}
                  onChange={(e) => set({ jumlah: Number(e.target.value.replace(/\D/g, '')) || 0 })}
                />
              </div>
              <TextField label="Link album (opsional)" type="url" value={a.link} onChange={(e) => set({ link: e.target.value })} placeholder="https://…" />
              <FotoKecil label="Foto sampul" value={a.sampul} onChange={(v) => set({ sampul: v ?? '' })} />
            </div>
          )}
        />
      </EditorCard>

      <EditorCard title="Agenda kegiatan" desc="“Kegiatan mendatang” di halaman Kabar Dusun. Otomatis diurutkan menurut tanggal saat disimpan.">
        <ListEditor
          items={draft.agenda}
          onChange={(v) => ubah((d) => (d.agenda = v))}
          blank={() => ({ tanggal: hariIni(), judul: '', jam: '', tempat: '', kategori: 'Kegiatan' })}
          addLabel="Tambah agenda"
          render={(a, set) => (
            <div className="flex flex-col gap-3">
              <TextField label="Nama kegiatan" value={a.judul} onChange={(e) => set({ judul: e.target.value })} />
              <div className="grid gap-3 sm:grid-cols-3">
                <TextField label="Tanggal" type="date" value={a.tanggal} onChange={(e) => set({ tanggal: e.target.value })} />
                <TextField label="Jam" value={a.jam} onChange={(e) => set({ jam: e.target.value })} placeholder="08.00" />
                <SelectField label="Kategori" options={kategoriBerita} value={a.kategori} onChange={(e) => set({ kategori: e.target.value })} />
              </div>
              <TextField label="Tempat" value={a.tempat} onChange={(e) => set({ tempat: e.target.value })} />
            </div>
          )}
        />
      </EditorCard>

      <SaveBar dirty={dirty} saving={saving} onSave={simpan} onReset={reset} />
      <Toast message={toast} onDone={() => setToast(null)} />
    </AdminPage>
  )
}
