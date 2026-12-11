import { useState, type ReactNode } from 'react'
import { MapPinned, RotateCcw, Trash2 } from 'lucide-react'
import { AdminPage } from '../../components/admin/AdminLayout'
import { EditorCard, ListEditor, SaveBar, useDraft } from '../../components/admin/Editor'
import { Dropzone, FotoKecil } from '../../components/admin/Dropzone'
import { PilihLokasi } from '../../components/admin/PilihLokasi'
import { EditorBatas } from '../../components/admin/EditorBatas'
import { googleMapsAktif } from '../../components/map/config'
import { Button } from '../../components/ui/Button'
import { SelectField, TextArea, TextField } from '../../components/ui/Form'
import { Modal, Toast } from '../../components/ui/Modal'
import { Tabs } from '../../components/ui/Tabs'
import { seedBerita, seedProduk } from '../../data/content'
import { useKegiatan, usePenduduk, usePeta, usePotensi, useProduk, useProfil, useSemuaBerita, useSitus } from '../../data/hooks'
import { buangContoh, dokumenContoh } from '../../data/kosong'
import { batasPapan, kategoriPeta, pusatDusun, titikPapan } from '../../data/konten'
import { firebaseAktif } from '../../lib/firebase'
import { sama } from '../../lib/sama'
import { resetStored } from '../../lib/store'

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
  const [versiBatas, setVersiBatas] = useState(0)

  return (
    <>
      {!googleMapsAktif && (
        <div className="rounded-lg border border-line bg-subtle p-4 text-body-sm text-fg-secondary">
          Google Maps belum aktif (API key belum diisi), jadi peta memakai gambar Papan Peta Informasi. Lokasi tetap bisa diatur dengan klik
          gambar atau menempel link Google Maps.
        </div>
      )}

      <EditorCard
        title="Tempat penting"
        desc="Daftar & penanda di halaman Peta (bisa dicari & difilter per kategori). Penanda hijau untuk fasilitas, oranye untuk tokoh masyarakat."
      >
        <div className="flex flex-col gap-3 rounded-lg border border-line bg-subtle p-4 sm:flex-row sm:items-center">
          <p className="flex-1 text-body-sm text-fg-secondary">
            Isi otomatis dengan 10 fasilitas (1–10) dan 8 tokoh masyarakat (A–H) dari Papan Peta Informasi Susukan 1, lengkap dengan link & koordinat
            Google Maps. Daftar yang ada sekarang akan diganti; belum tersimpan sebelum menekan Simpan.
          </p>
          <Button variant="secondary" icon={<MapPinned />} onClick={() => ubah((d) => (d.titik = structuredClone(titikPapan)))}>
            Isi dari papan peta
          </Button>
        </div>
        <ListEditor
          items={draft.titik}
          onChange={(v) => ubah((d) => (d.titik = v))}
          blank={() => ({ kode: '', nama: '', kategori: 'Fasilitas umum', keterangan: '', lat: pusatDusun.lat, lng: pusatDusun.lng, gmaps: '' })}
          addLabel="Tambah tempat"
          render={(t, set) => (
            <div className="flex flex-col gap-3">
              <div className="grid gap-3 sm:grid-cols-[120px_1fr]">
                <TextField label="Kode penanda" value={t.kode ?? ''} onChange={(e) => set({ kode: e.target.value.slice(0, 3) })} helper="mis. 1 atau A" />
                <TextField label="Nama tempat / tokoh" value={t.nama} onChange={(e) => set({ nama: e.target.value })} />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <SelectField label="Kategori" options={kategoriPeta} value={t.kategori} onChange={(e) => set({ kategori: e.target.value })} />
                <TextField label="Keterangan (opsional)" value={t.keterangan ?? ''} onChange={(e) => set({ keterangan: e.target.value })} placeholder="mis. Kepala RT 1" />
              </div>
              <TextField label="Link Google Maps (opsional)" type="url" value={t.gmaps} onChange={(e) => set({ gmaps: e.target.value })} placeholder="https://maps.app.goo.gl/…" />
              <BukaTutup label={`Atur lokasi di peta (${t.lat.toFixed(5)}, ${t.lng.toFixed(5)})`}>
                <PilihLokasi
                  value={{ lat: t.lat, lng: t.lng }}
                  kategori={t.kategori}
                  kode={t.kode}
                  lain={draft.titik.filter((o) => o !== t)}
                  onPilih={(v) =>
                    set({
                      lat: v.lat,
                      lng: v.lng,
                      ...(v.gmaps ? { gmaps: v.gmaps } : {}),
                      ...(v.nama && !t.nama.trim() ? { nama: v.nama } : {}),
                    })
                  }
                />
              </BukaTutup>
            </div>
          )}
        />
      </EditorCard>

      <EditorCard
        title="Garis batas dusun"
        desc="Garis merah putus-putus di peta. Geser titik sudut, tarik titik kecil di tengah garis untuk menambah sudut, klik kanan titik sudut untuk menghapus."
      >
        {googleMapsAktif ? (
          <BukaTutup label={`Ubah garis batas (${draft.batas.length} titik sudut)`}>
            <EditorBatas key={versiBatas} batas={draft.batas} onChange={(b) => ubah((d) => (d.batas = b))} />
          </BukaTutup>
        ) : (
          <p className="text-body-sm text-fg-secondary">Garis batas hanya bisa diubah setelah Google Maps aktif. Saat ini memakai garis dari papan peta.</p>
        )}
        <Button
          variant="secondary"
          icon={<RotateCcw />}
          className="self-start"
          onClick={() => {
            ubah((d) => (d.batas = structuredClone(batasPapan)))
            setVersiBatas((v) => v + 1)
          }}
        >
          Kembalikan ke batas papan peta
        </Button>
      </EditorCard>

      <SaveBar dirty={dirty} saving={saving} onSave={() => simpan(draft)} onReset={reset} />
      <Toast message={toast} onDone={() => setToast(null)} />
    </>
  )
}

/** Bagian yang baru dimuat saat dibuka (peta Google dihitung per muat, jadi jangan dimuat semua sekaligus). */
function BukaTutup({ label, children }: { label: string; children: ReactNode }) {
  const [buka, setBuka] = useState(false)
  return (
    <div className="flex flex-col gap-3">
      <button
        type="button"
        onClick={() => setBuka((v) => !v)}
        aria-expanded={buka}
        className="inline-flex items-center gap-1.5 self-start text-body-sm font-medium text-fg-brand hover:underline"
      >
        <MapPinned className="size-4" aria-hidden />
        {buka ? 'Tutup peta' : label}
      </button>
      {buka && children}
    </div>
  )
}

const KUNCI_DEMO = ['berita', 'produk', 'saran', 'pendaftaran', ...Object.keys(dokumenContoh).map((k) => 'konten/' + k)]

const NAMA_HALAMAN = {
  situs: 'Identitas & kontak',
  profil: 'Profil & Pengurus',
  potensi: 'Potensi',
  kegiatan: 'Galeri & agenda',
  peta: 'Peta',
  penduduk: 'Data Penduduk',
}

function DatabaseInfo() {
  const [konfirmasi, setKonfirmasi] = useState(false)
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

  return <HapusContoh />
}

/** Membuang data contoh yang masih tersisa di database, tanpa menyentuh isian admin. */
function HapusContoh() {
  const [berita, setBerita] = useSemuaBerita()
  const [produk, setProduk] = useProduk()
  const dokumen = {
    situs: useSitus(),
    profil: useProfil(),
    potensi: usePotensi(),
    kegiatan: useKegiatan(),
    peta: usePeta(),
    penduduk: usePenduduk(),
  }
  const [konfirmasi, setKonfirmasi] = useState(false)
  const [proses, setProses] = useState(false)
  const [toast, setToast] = useState<string | null>(null)

  const beritaAsli = berita.filter((b) => !seedBerita.some((c) => sama(b, c)))
  const produkAsli = produk.filter((p) => !seedProduk.some((c) => sama(p, c)))
  const nBerita = berita.length - beritaAsli.length
  const nProduk = produk.length - produkAsli.length
  const halaman = (Object.keys(dokumenContoh) as (keyof typeof dokumenContoh)[]).flatMap((k) => {
    const [nilai, simpan] = dokumen[k] as unknown as [unknown, (v: unknown) => Promise<void>]
    const [contoh, kosong] = dokumenContoh[k]
    const bersih = buangContoh(nilai, contoh, kosong)
    return sama(bersih, nilai) ? [] : [{ nama: NAMA_HALAMAN[k], simpan: () => simpan(bersih) }]
  })
  const bersihSemua = nBerita + nProduk + halaman.length === 0

  const hapus = async () => {
    setKonfirmasi(false)
    setProses(true)
    try {
      if (nBerita > 0 && !(await setBerita(beritaAsli))) return
      if (nProduk > 0 && !(await setProduk(produkAsli))) return
      for (const h of halaman) await h.simpan()
      setToast('Data contoh sudah dihapus.')
    } catch {
      /* pesan error ditampilkan global */
    } finally {
      setProses(false)
    }
  }

  return (
    <>
      <EditorCard title="Database online (Firebase)" desc="Perubahan dari panel admin langsung tampil untuk semua pengunjung.">
        {bersihSemua ? (
          <p className="max-w-[720px] text-body text-fg-secondary">Tidak ada data contoh di database.</p>
        ) : (
          <>
            <p className="max-w-[720px] text-body text-fg-secondary">
              Masih ada data contoh yang tampil di website: {nBerita} berita, {nProduk} UMKM
              {halaman.length > 0 && <>, dan sebagian isi {halaman.map((h) => h.nama).join(', ')}</>}. Isian yang sudah Anda ubah tidak
              ikut terhapus.
            </p>
            <Button variant="danger" icon={<Trash2 />} className="self-start" onClick={() => setKonfirmasi(true)} disabled={proses}>
              {proses ? 'Menghapus…' : 'Hapus data contoh'}
            </Button>
          </>
        )}
      </EditorCard>
      <Modal open={konfirmasi} onClose={() => setKonfirmasi(false)} title="Hapus data contoh?">
        <p className="text-body text-fg-secondary">
          {nBerita} berita dan {nProduk} UMKM contoh dihapus, dan isian lain yang masih sama persis dengan contoh dikosongkan. Bagian
          yang kosong tidak tampil di website sampai Anda mengisinya. Tidak bisa dibatalkan.
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <Button variant="secondary" onClick={() => setKonfirmasi(false)}>
            Batal
          </Button>
          <Button variant="danger" icon={<Trash2 />} onClick={hapus}>
            Hapus
          </Button>
        </div>
      </Modal>
      <Toast message={toast} onDone={() => setToast(null)} />
    </>
  )
}
