import { useState } from 'react'
import { AdminPage } from '../../components/admin/AdminLayout'
import { EditorCard, ListEditor, SaveBar, useDraft } from '../../components/admin/Editor'
import { Dropzone } from '../../components/admin/Dropzone'
import { TextArea, TextField } from '../../components/ui/Form'
import { Toast } from '../../components/ui/Modal'
import { useProfil } from '../../data/hooks'

export default function EditProfil() {
  const [profil, setProfil] = useProfil()
  const { draft, ubah, dirty, reset } = useDraft(profil)
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState<string | null>(null)

  const simpan = async () => {
    setSaving(true)
    try {
      await setProfil(draft)
      setToast('Profil dusun disimpan.')
    } catch {
      /* pesan error ditampilkan global */
    } finally {
      setSaving(false)
    }
  }

  const { sejarah, geografis: geo } = draft

  return (
    <AdminPage title="Profil dusun" crumb="Profil Dusun">
      <EditorCard title="Sejarah" desc="Tampil di halaman Profil → Asal-usul nama Susukan.">
        <ListEditor
          items={sejarah.paragraf}
          onChange={(v) => ubah((d) => (d.sejarah.paragraf = v))}
          blank={() => ''}
          addLabel="Tambah paragraf"
          itemLabel={(_, i) => `Paragraf ${i + 1}`}
          render={(p, _set, i) => (
            <TextArea
              label="Isi paragraf"
              rows={4}
              value={p}
              onChange={(e) => ubah((d) => (d.sejarah.paragraf[i] = e.target.value))}
            />
          )}
        />
        <p className="pt-2 text-body-sm font-medium text-fg">Garis waktu</p>
        <ListEditor
          items={sejarah.timeline}
          onChange={(v) => ubah((d) => (d.sejarah.timeline = v))}
          blank={() => ({ tahun: '', peristiwa: '' })}
          addLabel="Tambah peristiwa"
          render={(t, set) => (
            <div className="grid gap-3 sm:grid-cols-[140px_1fr]">
              <TextField label="Tahun" value={t.tahun} onChange={(e) => set({ tahun: e.target.value })} />
              <TextField label="Peristiwa" value={t.peristiwa} onChange={(e) => set({ peristiwa: e.target.value })} />
            </div>
          )}
        />
        <Dropzone label="Foto lama / suasana dusun" value={sejarah.foto} onChange={(v) => ubah((d) => (d.sejarah.foto = v ?? ''))} />
      </EditorCard>

      <EditorCard title="Visi & misi">
        <TextArea label="Visi" rows={3} value={draft.visi} onChange={(e) => ubah((d) => (d.visi = e.target.value))} helper="Tanpa tanda kutip — tanda kutip ditambahkan otomatis." />
        <TextField
          label="Catatan di bawah visi (opsional)"
          value={draft.visiCatatan}
          onChange={(e) => ubah((d) => (d.visiCatatan = e.target.value))}
        />
        <p className="pt-2 text-body-sm font-medium text-fg">Misi</p>
        <ListEditor
          items={draft.misi}
          onChange={(v) => ubah((d) => (d.misi = v))}
          blank={() => ''}
          addLabel="Tambah misi"
          itemLabel={(_, i) => `Misi ${String(i + 1).padStart(2, '0')}`}
          render={(m, _s, i) => (
            <TextField label="Isi misi" value={m} onChange={(e) => ubah((d) => (d.misi[i] = e.target.value))} />
          )}
        />
      </EditorCard>

      <EditorCard title="Kondisi geografis" desc="Jumlah RT diambil otomatis dari Data Penduduk.">
        <div className="grid gap-4 sm:grid-cols-3">
          <TextField label="Luas wilayah" value={geo.luas} onChange={(e) => ubah((d) => (d.geografis.luas = e.target.value))} helper="mis. 48 ha" />
          <TextField
            label="Ketinggian (mdpl)"
            value={geo.ketinggian}
            onChange={(e) => ubah((d) => (d.geografis.ketinggian = e.target.value))}
            helper="mis. ±120"
          />
          <TextField
            label="Jarak ke kantor desa"
            value={geo.jarakKantorDesa}
            onChange={(e) => ubah((d) => (d.geografis.jarakKantorDesa = e.target.value))}
            helper="mis. 1,2 km"
          />
        </div>
        <p className="pt-2 text-body-sm font-medium text-fg">Batas wilayah</p>
        <div className="grid gap-4 sm:grid-cols-2">
          {geo.batas.map((b, i) => (
            <TextField
              key={b.arah}
              label={b.arah}
              value={b.wilayah}
              onChange={(e) => ubah((d) => (d.geografis.batas[i].wilayah = e.target.value))}
            />
          ))}
        </div>
        <Dropzone label="Gambar peta batas wilayah" value={geo.fotoPeta} onChange={(v) => ubah((d) => (d.geografis.fotoPeta = v ?? ''))} />
      </EditorCard>

      <SaveBar dirty={dirty} saving={saving} onSave={simpan} onReset={reset} />
      <Toast message={toast} onDone={() => setToast(null)} />
    </AdminPage>
  )
}
