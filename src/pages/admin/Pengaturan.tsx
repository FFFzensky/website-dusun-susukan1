import { useState } from 'react'
import { Database, RotateCcw } from 'lucide-react'
import { AdminPage } from '../../components/admin/AdminLayout'
import { EditorCard, ListEditor, SaveBar, useDraft } from '../../components/admin/Editor'
import { Dropzone, FotoKecil } from '../../components/admin/Dropzone'
import { Button } from '../../components/ui/Button'
import { SelectField, TextArea, TextField } from '../../components/ui/Form'
import { Modal, Toast } from '../../components/ui/Modal'
import { Tabs } from '../../components/ui/Tabs'
import { dataContoh, useSemuaBerita, usePeta, useSitus } from '../../data/hooks'
import { kategoriPeta } from '../../data/konten'
import { firebaseAktif } from '../../lib/firebase'
import { isiDataContoh, resetStored } from '../../lib/store'

type Tab = 'identitas' | 'peta' | 'database'

export default function Pengaturan() {
  const [tab, setTab] = useState<Tab>('identitas')
  return (
    <AdminPage title="Pengaturan" crumb="Pengaturan">
      <Tabs<Tab>
        label="Bagian pengaturan"
        items={[
          { value: 'identitas', label: 'Identitas & kontak' },
          { value: 'peta', label: 'Peta' },
          { value: 'database', label: 'Database' },
        ]}
        value={tab}
        onChange={setTab}
      />
      {tab === 'identitas' && <Identitas />}
      {tab === 'peta' && <PetaEditor />}
      {tab === 'database' && <DatabaseInfo />}
    </AdminPage>
  )
}

function useSimpan<T>(setter: (v: T) => Promise<void>, pesan: string) {
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState<string | null>(null)
  const simpan = async (v: T) => {
    setSaving(true)
    try {
      await setter(v)
      setToast(pesan)
    } catch {
      /* pesan error ditampilkan global */
    } finally {
      setSaving(false)
    }
  }
  return { saving, toast, setToast, simpan }
}

function Identitas() {
  const [situs, setSitus] = useSitus()
  const { draft, ubah, dirty, reset } = useDraft(situs)
  const { saving, toast, setToast, simpan } = useSimpan(setSitus, 'Identitas & kontak disimpan.')
  const k = draft.kontak
  return (
    <>
      <EditorCard title="Identitas dusun">
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField label="Nama di logo" value={draft.nama} onChange={(e) => ubah((d) => (d.nama = e.target.value))} helper="mis. Dukuh Susukan 1" />
          <TextField label="Nama dusun" value={draft.namaDusun} onChange={(e) => ubah((d) => (d.namaDusun = e.target.value))} helper="mis. Dusun Susukan 1" />
          <TextField label="Kelurahan" value={draft.kelurahan} onChange={(e) => ubah((d) => (d.kelurahan = e.target.value))} />
          <TextField label="Desa / kalurahan" value={draft.desa} onChange={(e) => ubah((d) => (d.desa = e.target.value))} />
        </div>
        <TextArea label="Deskripsi singkat (di footer)" rows={2} value={draft.deskripsi} onChange={(e) => ubah((d) => (d.deskripsi = e.target.value))} />
        <TextField label="Dirancang oleh (di footer)" value={draft.kampusKKN} onChange={(e) => ubah((d) => (d.kampusKKN = e.target.value))} />
        <Dropzone label="Foto latar Beranda (opsional)" value={draft.heroFoto} onChange={(v) => ubah((d) => (d.heroFoto = v ?? ''))} />
      </EditorCard>

      <EditorCard title="Kepala Dusun & sambutan" desc="Bagian “Sambutan Kepala Dusun” di Beranda.">
        <TextField label="Nama Kepala Dusun" value={draft.kepalaDusun.nama} onChange={(e) => ubah((d) => (d.kepalaDusun.nama = e.target.value))} />
        <FotoKecil label="Foto Kepala Dusun" value={draft.kepalaDusun.foto} onChange={(v) => ubah((d) => (d.kepalaDusun.foto = v ?? ''))} />
        <TextArea label="Kutipan" rows={3} value={draft.kepalaDusun.kutipan} onChange={(e) => ubah((d) => (d.kepalaDusun.kutipan = e.target.value))} helper="Tanpa tanda kutip." />
        <TextArea label="Isi sambutan" rows={4} value={draft.kepalaDusun.sambutan} onChange={(e) => ubah((d) => (d.kepalaDusun.sambutan = e.target.value))} />
      </EditorCard>

      <EditorCard title="Kontak & layanan">
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField
            label="Nomor WhatsApp Kadus"
            inputMode="tel"
            value={k.whatsapp}
            onChange={(e) => ubah((d) => (d.kontak.whatsapp = e.target.value))}
            helper="Dipakai tombol “Chat WhatsApp”. Format bebas: 0812… atau +62812…"
          />
          <TextField label="Nomor telepon (ditampilkan)" value={k.telepon} onChange={(e) => ubah((d) => (d.kontak.telepon = e.target.value))} />
          <TextField label="Email" type="email" value={k.email} onChange={(e) => ubah((d) => (d.kontak.email = e.target.value))} />
          <TextField label="Alamat singkat (footer)" value={k.alamat} onChange={(e) => ubah((d) => (d.kontak.alamat = e.target.value))} />
          <TextField label="Jam layanan" value={k.jamLayanan} onChange={(e) => ubah((d) => (d.kontak.jamLayanan = e.target.value))} />
          <TextField label="Catatan jam layanan" value={k.jamLayananCatatan} onChange={(e) => ubah((d) => (d.kontak.jamLayananCatatan = e.target.value))} />
        </div>
        <TextArea label="Alamat lengkap (halaman Kontak)" rows={2} value={k.alamatLengkap} onChange={(e) => ubah((d) => (d.kontak.alamatLengkap = e.target.value))} />
        <div className="grid gap-4 sm:grid-cols-3">
          <TextField label="Link Instagram" type="url" value={draft.sosial.instagram} onChange={(e) => ubah((d) => (d.sosial.instagram = e.target.value))} placeholder="https://instagram.com/…" />
          <TextField label="Link YouTube" type="url" value={draft.sosial.youtube} onChange={(e) => ubah((d) => (d.sosial.youtube = e.target.value))} placeholder="https://youtube.com/…" />
          <TextField label="Website resmi desa" type="url" value={draft.websiteDesa} onChange={(e) => ubah((d) => (d.websiteDesa = e.target.value))} placeholder="https://…" />
        </div>
      </EditorCard>

      <EditorCard title="Nomor penting" desc="Daftar di halaman Kontak.">
        <ListEditor
          items={draft.nomorPenting}
          onChange={(v) => ubah((d) => (d.nomorPenting = v))}
          blank={() => ({ nama: '', nomor: '' })}
          addLabel="Tambah nomor"
          render={(n, set) => (
            <div className="grid gap-3 sm:grid-cols-2">
              <TextField label="Nama" value={n.nama} onChange={(e) => set({ nama: e.target.value })} />
              <TextField label="Nomor" inputMode="tel" value={n.nomor} onChange={(e) => set({ nomor: e.target.value })} />
            </div>
          )}
        />
      </EditorCard>

      <EditorCard title="Langkah mengurus surat pengantar">
        <ListEditor
          items={draft.langkahSurat}
          onChange={(v) => ubah((d) => (d.langkahSurat = v))}
          blank={() => ''}
          addLabel="Tambah langkah"
          itemLabel={(_, i) => `Langkah ${i + 1}`}
          render={(l, _s, i) => <TextField label="Isi langkah" value={l} onChange={(e) => ubah((d) => (d.langkahSurat[i] = e.target.value))} />}
        />
      </EditorCard>

      <SaveBar dirty={dirty} saving={saving} onSave={() => simpan(draft)} onReset={reset} />
      <Toast message={toast} onDone={() => setToast(null)} />
    </>
  )
}

function PetaEditor() {
  const [peta, setPeta] = usePeta()
  const { draft, ubah, dirty, reset } = useDraft(peta)
  const { saving, toast, setToast, simpan } = useSimpan(setPeta, 'Peta disimpan.')

  const ambilSrc = (v: string) => {
    // Admin boleh menempel seluruh kode <iframe …>; ambil isi src-nya saja.
    const m = v.match(/src="([^"]+)"/)
    return (m ? m[1] : v).trim()
  }

  return (
    <>
      <EditorCard
        title="Google My Maps"
        desc={
          <>
            Buat peta di Google My Maps, tandai tempat-tempat penting, lalu pilih <b>Bagikan → Sematkan di situs saya</b>. Tempel
            kode atau link-nya di sini. Selama kosong, website menampilkan pratinjau peta dengan label tempat.
          </>
        }
      >
        <TextArea
          label="Kode / link embed"
          rows={3}
          value={draft.embedUrl}
          onChange={(e) => ubah((d) => (d.embedUrl = ambilSrc(e.target.value)))}
          placeholder='<iframe src="https://www.google.com/maps/d/embed?mid=…"></iframe>'
          helper={draft.embedUrl && !draft.embedUrl.startsWith('https://www.google.com/maps') ? 'Link sebaiknya diawali https://www.google.com/maps…' : undefined}
        />
      </EditorCard>

      <EditorCard title="Tempat penting" desc="Daftar di halaman Peta (bisa dicari & difilter per kategori).">
        <ListEditor
          items={draft.titik}
          onChange={(v) => ubah((d) => (d.titik = v))}
          blank={() => ({ nama: '', label: '', kategori: 'Fasilitas umum', rt: 'RT 01', x: 45, y: 45, gmaps: '' })}
          addLabel="Tambah tempat"
          render={(t, set) => (
            <div className="flex flex-col gap-3">
              <div className="grid gap-3 sm:grid-cols-2">
                <TextField label="Nama tempat" value={t.nama} onChange={(e) => set({ nama: e.target.value, label: t.label || e.target.value })} />
                <TextField label="Label pendek di peta" value={t.label} onChange={(e) => set({ label: e.target.value })} />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <SelectField label="Kategori" options={kategoriPeta} value={t.kategori} onChange={(e) => set({ kategori: e.target.value })} />
                <TextField label="RT" value={t.rt} onChange={(e) => set({ rt: e.target.value })} />
              </div>
              <TextField label="Link Google Maps (opsional)" type="url" value={t.gmaps} onChange={(e) => set({ gmaps: e.target.value })} placeholder="https://maps.app.goo.gl/…" />
              <div className="grid gap-3 sm:grid-cols-2">
                <TextField
                  label="Posisi label: dari kiri (%)"
                  inputMode="numeric"
                  value={t.x}
                  onChange={(e) => set({ x: Math.min(90, Number(e.target.value.replace(/\D/g, '')) || 0) })}
                  helper="Hanya untuk pratinjau peta."
                />
                <TextField
                  label="Posisi label: dari atas (%)"
                  inputMode="numeric"
                  value={t.y}
                  onChange={(e) => set({ y: Math.min(90, Number(e.target.value.replace(/\D/g, '')) || 0) })}
                />
              </div>
            </div>
          )}
        />
      </EditorCard>

      <SaveBar dirty={dirty} saving={saving} onSave={() => simpan(draft)} onReset={reset} />
      <Toast message={toast} onDone={() => setToast(null)} />
    </>
  )
}

const KUNCI_DEMO = ['berita', 'produk', 'saran', 'pendaftaran', ...Object.keys(dataContoh.dokumen)]

function DatabaseInfo() {
  const [berita] = useSemuaBerita()
  const [konfirmasi, setKonfirmasi] = useState(false)
  const [proses, setProses] = useState(false)
  const [toast, setToast] = useState<string | null>(null)

  if (!firebaseAktif) {
    return (
      <>
        <EditorCard title="Mode demo" desc="Database online belum disambungkan.">
          <p className="max-w-[720px] text-body text-fg-secondary">
            Semua perubahan saat ini hanya tersimpan di <b>browser ini</b> (localStorage), belum terlihat oleh pengunjung lain.
            Untuk menyimpan data secara online, isi konfigurasi Firebase di file <code className="rounded bg-muted px-1.5">.env.local</code>{' '}
            (langkahnya ada di README).
          </p>
          <Button variant="danger" icon={<RotateCcw />} className="self-start" onClick={() => setKonfirmasi(true)}>
            Kembalikan ke data contoh
          </Button>
        </EditorCard>
        <Modal open={konfirmasi} onClose={() => setKonfirmasi(false)} title="Reset semua data?">
          <p className="text-body text-fg-secondary">
            Semua berita, produk, konten, dan pesan yang tersimpan di browser ini akan dihapus dan diganti data contoh. Tidak bisa
            dibatalkan.
          </p>
          <div className="mt-6 flex justify-end gap-3">
            <Button variant="secondary" onClick={() => setKonfirmasi(false)}>
              Batal
            </Button>
            <Button
              variant="danger"
              icon={<RotateCcw />}
              onClick={() => {
                KUNCI_DEMO.forEach(resetStored)
                setKonfirmasi(false)
                setToast('Data dikembalikan ke contoh.')
              }}
            >
              Reset
            </Button>
          </div>
        </Modal>
        <Toast message={toast} onDone={() => setToast(null)} />
      </>
    )
  }

  return (
    <>
      <EditorCard title="Database online (Firebase)" desc="Perubahan dari panel admin langsung tampil untuk semua pengunjung.">
        <p className="max-w-[720px] text-body text-fg-secondary">
          Database baru masih kosong. Tombol di bawah mengisinya dengan data contoh dari desain (berita, produk UMKM, profil, data
          penduduk, dll.) supaya admin tinggal mengganti isinya. Data yang sudah ada dengan nama yang sama akan ditimpa.
        </p>
        <Button icon={<Database />} className="self-start" onClick={() => setKonfirmasi(true)} disabled={proses}>
          {proses ? 'Mengisi…' : 'Isi database dengan data contoh'}
        </Button>
      </EditorCard>
      <Modal open={konfirmasi} onClose={() => setKonfirmasi(false)} title="Isi data contoh?">
        <p className="text-body text-fg-secondary">
          {berita.length > 0
            ? `Database sudah berisi ${berita.length} berita. Berita/produk contoh dengan ID yang sama dan semua halaman konten (profil, potensi, galeri, peta, penduduk, identitas) akan ditimpa dengan data contoh.`
            : 'Database akan diisi dengan data contoh dari desain.'}
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <Button variant="secondary" onClick={() => setKonfirmasi(false)}>
            Batal
          </Button>
          <Button
            icon={<Database />}
            onClick={async () => {
              setKonfirmasi(false)
              setProses(true)
              try {
                await isiDataContoh(dataContoh.koleksi, dataContoh.dokumen)
                setToast('Database diisi data contoh.')
              } catch {
                setToast('Gagal mengisi database. Pastikan akun Anda terdaftar sebagai admin.')
              } finally {
                setProses(false)
              }
            }}
          >
            Isi sekarang
          </Button>
        </div>
      </Modal>
      <Toast message={toast} onDone={() => setToast(null)} />
    </>
  )
}
