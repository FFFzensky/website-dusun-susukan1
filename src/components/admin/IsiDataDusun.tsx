import { useState } from 'react'
import { DatabaseZap } from 'lucide-react'
import { Button } from '../ui/Button'
import { glassCard } from '../ui/Cards'
import { Toast } from '../ui/Modal'
import { usePeta, usePotensi, useProfil } from '../../data/hooks'
import { batasPapan, pengurusPapan, seedPotensi, strukturPapan, titikPapan, type Orang } from '../../data/konten'
import { cn } from '../../lib/cn'

const pakaiFoto = (baru: Orang, lama?: Orang): Orang => ({ ...baru, foto: lama?.foto || '' })

/**
 * Satu tombol untuk menyimpan data asli dusun ke database:
 * pengurus (papan peta + daftar tokoh), titik & garis batas peta, dan potensi (jika masih kosong).
 * Foto yang sudah diunggah dan titik tambahan buatan admin tetap dipertahankan.
 */
export function IsiDataDusun() {
  const [, setProfil] = useProfil()
  const [, setPeta] = usePeta()
  const [potensi, setPotensi] = usePotensi()
  const [proses, setProses] = useState(false)
  const [toast, setToast] = useState<string | null>(null)

  const isi = async () => {
    if (!confirm('Simpan data pengurus, titik peta, garis batas, dan potensi Susukan 1 ke database? Foto yang sudah ada tetap dipakai.')) return
    setProses(true)
    try {
      await setProfil((p) => ({
        ...p,
        struktur: {
          kadus: pakaiFoto(strukturPapan.kadus, p.struktur.kadus),
          rw: strukturPapan.rw.map((o, i) => pakaiFoto(o, p.struktur.rw[i])),
          rt: strukturPapan.rt.map((o, i) => pakaiFoto(o, p.struktur.rt[i])),
        },
        pengurusBeranda: pengurusPapan.map((o, i) => pakaiFoto(o, p.pengurusBeranda[i])),
      }))
      const kodePapan = new Set(titikPapan.map((t) => t.kode))
      await setPeta((p) => ({
        ...p,
        // titik papan diperbarui, titik tambahan admin (UMKM/tempat lain) tetap ada
        titik: [...titikPapan, ...p.titik.filter((t) => !t.kode || !kodePapan.has(t.kode))],
        batas: batasPapan,
      }))
      if (!potensi.unggulan.judul) await setPotensi(seedPotensi)
      setToast('Data dusun tersimpan di database.')
    } catch {
      /* pesan error ditampilkan global */
    } finally {
      setProses(false)
    }
  }

  return (
    <div className={cn(glassCard, 'flex flex-col gap-3 p-5 sm:flex-row sm:items-center')}>
      <div className="flex-1">
        <p className="text-body font-semibold text-fg">Isi data dusun ke database</p>
        <p className="text-body-sm text-fg-secondary">
          Kepala Dukuh, Kepala RW & RT, tokoh di Beranda (termasuk Pak Maryoto, LPM), titik & garis batas peta, dan potensi.
        </p>
      </div>
      <Button icon={<DatabaseZap />} onClick={isi} disabled={proses}>
        {proses ? 'Menyimpan…' : 'Isi sekarang'}
      </Button>
      <Toast message={toast} onDone={() => setToast(null)} />
    </div>
  )
}
