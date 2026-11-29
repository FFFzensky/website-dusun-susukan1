import { useState } from 'react'
import { RotateCcw } from 'lucide-react'
import { AdminPage } from '../../components/admin/AdminLayout'
import { Button } from '../../components/ui/Button'
import { Modal, Toast } from '../../components/ui/Modal'
import { glassCard } from '../../components/ui/Cards'
import { resetStored } from '../../lib/store'
import { cn } from '../../lib/cn'

const KUNCI = ['berita', 'produk', 'penduduk-v2', 'saran', 'pendaftaran-umkm']

export default function Pengaturan() {
  const [konfirmasi, setKonfirmasi] = useState(false)
  const [toast, setToast] = useState<string | null>(null)
  return (
    <AdminPage title="Pengaturan">
      <div className={cn(glassCard, 'flex flex-col items-start gap-4 border-line p-6 md:p-8')}>
        <h2 className="text-h3 text-fg">Penyimpanan data</h2>
        <p className="max-w-[720px] text-body text-fg-secondary">
          Website ini belum memakai server/database. Berita, produk, data penduduk, dan pesan yang diubah di panel admin
          disimpan di <b>browser ini saja</b> (localStorage). Artinya perubahan belum terlihat oleh pengunjung di perangkat
          lain sampai website disambungkan ke backend. Lihat README di repo untuk langkah menyambungkan ke Supabase/Firebase.
        </p>
      </div>
      <div className={cn(glassCard, 'flex flex-col items-start gap-4 border-line p-6 md:p-8')}>
        <h2 className="text-h3 text-fg">Kembalikan data contoh</h2>
        <p className="max-w-[720px] text-body text-fg-secondary">
          Menghapus semua perubahan di browser ini dan memakai lagi data contoh dari desain.
        </p>
        <Button variant="danger" icon={<RotateCcw />} onClick={() => setKonfirmasi(true)}>
          Reset ke data contoh
        </Button>
      </div>
      <Modal open={konfirmasi} onClose={() => setKonfirmasi(false)} title="Reset semua data?">
        <p className="text-body text-fg-secondary">
          Semua berita, produk, data penduduk, dan pesan yang tersimpan di browser ini akan dihapus dan diganti data contoh.
          Tindakan ini tidak bisa dibatalkan.
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <Button variant="secondary" onClick={() => setKonfirmasi(false)}>
            Batal
          </Button>
          <Button
            variant="danger"
            icon={<RotateCcw />}
            onClick={() => {
              KUNCI.forEach(resetStored)
              setKonfirmasi(false)
              setToast('Data dikembalikan ke contoh.')
            }}
          >
            Reset
          </Button>
        </div>
      </Modal>
      <Toast message={toast} onDone={() => setToast(null)} />
    </AdminPage>
  )
}
