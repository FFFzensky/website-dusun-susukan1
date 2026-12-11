import { useState } from 'react'
import { MapPinned, Users } from 'lucide-react'
import { AdminPage } from '../../components/admin/AdminLayout'
import { EditorCard, ListEditor, SaveBar, useDraft } from '../../components/admin/Editor'
import { FotoKecil } from '../../components/admin/Dropzone'
import { Button } from '../../components/ui/Button'
import { SelectField, TextArea, TextField } from '../../components/ui/Form'
import { Toast } from '../../components/ui/Modal'
import { ikonLembaga } from '../../components/ui/ikonLembaga'
import { useProfil } from '../../data/hooks'
import { pengurusPapan, strukturPapan, type Lembaga, type Orang } from '../../data/konten'

function OrangFields({ o, set }: { o: Orang; set: (p: Partial<Orang>) => void }) {
  return (
    <div className="flex flex-col gap-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <TextField label="Nama" value={o.nama} onChange={(e) => set({ nama: e.target.value })} />
        <TextField label="Jabatan" value={o.jabatan} onChange={(e) => set({ jabatan: e.target.value })} />
      </div>
      <FotoKecil round label="Foto" value={o.foto} onChange={(v) => set({ foto: v ?? '' })} />
    </div>
  )
}

const ikonOpsi = Object.entries(ikonLembaga).map(([k, v]) => ({ k: k as Lembaga['ikon'], label: v.label }))

export default function EditPengurus() {
  const [profil, setProfil] = useProfil()
  const { draft, ubah, dirty, reset } = useDraft(profil)
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState<string | null>(null)

  const simpan = async () => {
    setSaving(true)
    try {
      await setProfil(draft)
      setToast('Data pengurus disimpan.')
    } catch {
      /* pesan error ditampilkan global */
    } finally {
      setSaving(false)
    }
  }

  const s = draft.struktur
  return (
    <AdminPage title="Pengurus" crumb="Pengurus">
      <EditorCard title="Struktur organisasi" desc="Bagan di halaman Profil: Kepala Dukuh → Kepala RW → Kepala RT.">
        <div className="flex flex-col gap-3 rounded-lg border border-line bg-subtle p-4 sm:flex-row sm:items-center">
          <p className="flex-1 text-body-sm text-fg-secondary">
            Isi nama & jabatan sesuai Papan Peta Informasi Susukan 1: Kepala Dukuh, 2 Kepala RW, dan 5 Kepala RT. Foto yang sudah ada di posisi
            yang sama tetap dipakai. Belum tersimpan sebelum menekan Simpan.
          </p>
          <Button
            variant="secondary"
            icon={<MapPinned />}
            onClick={() =>
              ubah((d) => {
                const pakaiFoto = (baru: Orang, lama?: Orang) => ({ ...baru, foto: lama?.foto ?? '' })
                d.struktur.kadus = pakaiFoto(strukturPapan.kadus, d.struktur.kadus)
                d.struktur.rw = strukturPapan.rw.map((o, i) => pakaiFoto(o, d.struktur.rw[i]))
                d.struktur.rt = strukturPapan.rt.map((o, i) => pakaiFoto(o, d.struktur.rt[i]))
              })
            }
          >
            Isi dari papan peta
          </Button>
        </div>
        <TextField label="Periode" value={draft.periode} onChange={(e) => ubah((d) => (d.periode = e.target.value))} helper="mis. 2024–2029" />
        <div className="rounded-lg border border-line bg-subtle p-4">
          <p className="mb-3 text-caption text-fg-secondary">Kepala Dukuh</p>
          <OrangFields o={s.kadus} set={(p) => ubah((d) => Object.assign(d.struktur.kadus, p))} />
        </div>
        <p className="pt-2 text-body-sm font-medium text-fg">Kepala RW</p>
        <ListEditor
          items={s.rw}
          onChange={(v) => ubah((d) => (d.struktur.rw = v))}
          blank={() => ({ nama: '', jabatan: `Kepala RW ${s.rw.length + 1}`, foto: '' })}
          addLabel="Tambah Kepala RW"
          max={4}
          render={(o, set) => <OrangFields o={o} set={set} />}
        />
        <p className="pt-2 text-body-sm font-medium text-fg">Kepala RT</p>
        <ListEditor
          items={s.rt}
          onChange={(v) => ubah((d) => (d.struktur.rt = v))}
          blank={() => ({ nama: '', jabatan: `Kepala RT ${s.rt.length + 1}`, foto: '' })}
          addLabel="Tambah Kepala RT"
          max={6}
          render={(o, set) => <OrangFields o={o} set={set} />}
        />
      </EditorCard>

      <EditorCard title="Pengurus di Beranda" desc="Kartu “Mereka yang melayani” di Beranda. Disarankan 5 orang.">
        <div className="flex flex-col gap-3 rounded-lg border border-line bg-subtle p-4 sm:flex-row sm:items-center">
          <p className="flex-1 text-body-sm text-fg-secondary">
            Isi dengan Pak Witono (RT 5), Pak Heri Paryanto (RT 4), Pak Yunanta (RT 3), Pak Kahana (RT 2), dan Pak Maryoto (LPM). Foto yang
            sudah ada di posisi yang sama tetap dipakai.
          </p>
          <Button
            variant="secondary"
            icon={<Users />}
            onClick={() => ubah((d) => (d.pengurusBeranda = pengurusPapan.map((o, i) => ({ ...o, foto: d.pengurusBeranda[i]?.foto ?? '' }))))}
          >
            Isi daftar tokoh
          </Button>
        </div>
        <ListEditor
          items={draft.pengurusBeranda}
          onChange={(v) => ubah((d) => (d.pengurusBeranda = v))}
          blank={() => ({ nama: '', jabatan: '', foto: '' })}
          addLabel="Tambah orang"
          max={10}
          render={(o, set) => <OrangFields o={o} set={set} />}
        />
      </EditorCard>

      <EditorCard title="Lembaga warga" desc="PKK, Karang Taruna, Posyandu, Kelompok Tani, dan lainnya.">
        <ListEditor<Lembaga>
          items={draft.lembaga}
          onChange={(v) => ubah((d) => (d.lembaga = v))}
          blank={() => ({ nama: '', keterangan: '', ikon: 'users' })}
          addLabel="Tambah lembaga"
          render={(l, set) => (
            <div className="flex flex-col gap-3">
              <div className="grid gap-3 sm:grid-cols-2">
                <TextField label="Nama lembaga" value={l.nama} onChange={(e) => set({ nama: e.target.value })} />
                <SelectField
                  label="Ikon"
                  options={ikonOpsi.map((o) => o.label)}
                  value={ikonLembaga[l.ikon]?.label}
                  onChange={(e) => set({ ikon: ikonOpsi.find((o) => o.label === e.target.value)?.k ?? 'users' })}
                />
              </div>
              <TextArea label="Keterangan" rows={2} value={l.keterangan} onChange={(e) => set({ keterangan: e.target.value })} />
            </div>
          )}
        />
      </EditorCard>

      <SaveBar dirty={dirty} saving={saving} onSave={simpan} onReset={reset} />
      <Toast message={toast} onDone={() => setToast(null)} />
    </AdminPage>
  )
}
