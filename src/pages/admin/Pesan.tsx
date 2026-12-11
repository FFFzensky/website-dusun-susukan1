import { useState } from 'react'
import { Check, MessageCircle, Plus, Trash2 } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { AdminPage } from '../../components/admin/AdminLayout'
import { Badge } from '../../components/ui/Badge'
import { Button, IconButton } from '../../components/ui/Button'
import { Tabs } from '../../components/ui/Tabs'
import { glassCard } from '../../components/ui/Cards'
import { usePendaftaran, useProduk, useSaran } from '../../data/hooks'
import { newId } from '../../lib/store'
import { cn } from '../../lib/cn'
import { formatTanggal, waLink } from '../../lib/format'

type Tab = 'saran' | 'pendaftaran'

export default function Pesan() {
  const [saran, setSaran] = useSaran()
  const [daftar, setDaftar] = usePendaftaran()
  const [, setProduk] = useProduk()
  const navigate = useNavigate()
  const [proses, setProses] = useState(false)
  const [tab, setTab] = useState<Tab>(location.hash === '#pendaftaran' ? 'pendaftaran' : 'saran')

  return (
    <AdminPage title="Pesan masuk">
      <Tabs<Tab>
        label="Jenis pesan"
        items={[
          { value: 'saran', label: `Saran & pertanyaan (${saran.length})` },
          { value: 'pendaftaran', label: `Pendaftaran UMKM (${daftar.length})` },
        ]}
        value={tab}
        onChange={setTab}
      />

      {tab === 'saran' && (
        <div className={cn(glassCard, 'flex flex-col border-line p-3')}>
          {saran.length === 0 && (
            <p className="p-10 text-center text-body text-fg-secondary">
              Belum ada pesan. Pesan dari formulir di halaman Kontak akan muncul di sini.
            </p>
          )}
          {saran.map((s) => (
            <div key={s.id} className="flex flex-col gap-3 border-b border-line p-4 last:border-0 sm:flex-row sm:items-start">
              <span
                className={cn(
                  'flex size-10 shrink-0 items-center justify-center rounded-full text-body font-semibold',
                  s.dibaca ? 'bg-muted text-fg-secondary' : 'bg-accent-soft text-fg-brand',
                )}
              >
                {s.nama.charAt(0).toUpperCase() || '?'}
              </span>
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-body font-semibold text-fg">{s.nama}</span>
                  {!s.dibaca && <Badge>Baru</Badge>}
                  <span className="text-body-sm text-fg-secondary">{formatTanggal(s.tanggal)}</span>
                </div>
                {s.kontak && <span className="text-body-sm text-fg-secondary">{s.kontak}</span>}
                <p className="text-body whitespace-pre-line text-fg">{s.pesan}</p>
              </div>
              <div className="flex gap-2">
                {/\d{8}/.test(s.kontak.replace(/\D/g, '')) && (
                  <a
                    href={waLink(s.kontak, `Halo ${s.nama}, terima kasih atas pesannya.`)}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Balas ${s.nama} lewat WhatsApp`}
                    className="flex size-10 items-center justify-center rounded-full bg-accent text-fg-on-accent"
                  >
                    <MessageCircle className="size-[18px]" />
                  </a>
                )}
                {!s.dibaca && (
                  <IconButton
                    aria-label="Tandai sudah dibaca"
                    title="Tandai sudah dibaca"
                    onClick={() => setSaran((p) => p.map((x) => (x.id === s.id ? { ...x, dibaca: true } : x)))}
                  >
                    <Check />
                  </IconButton>
                )}
                <IconButton tone="danger" aria-label="Hapus pesan" onClick={() => setSaran((p) => p.filter((x) => x.id !== s.id))}>
                  <Trash2 />
                </IconButton>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'pendaftaran' && (
        <div className={cn(glassCard, 'flex flex-col border-line p-3')} id="pendaftaran">
          {daftar.length === 0 && (
            <p className="p-10 text-center text-body text-fg-secondary">
              Belum ada pendaftaran. Warga mendaftar lewat tombol “Daftarkan usaha” di halaman Potensi & UMKM.
            </p>
          )}
          {daftar.map((d) => (
            <div key={d.id} className="flex flex-col gap-3 border-b border-line p-4 last:border-0 md:flex-row md:items-start">
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-body font-semibold text-fg">{d.namaUsaha}</span>
                  <span className="text-body-sm text-fg-secondary">{formatTanggal(d.tanggal)}</span>
                </div>
                {d.gmaps && (
                  <a href={d.gmaps} target="_blank" rel="noreferrer" className="text-body-sm break-all text-fg-brand hover:underline">
                    {d.gmaps}
                  </a>
                )}
                {/* Pendaftaran lama (sebelum formulir disederhanakan) */}
                {(d.pemilik || d.produk) && (
                  <p className="text-body-sm whitespace-pre-line text-fg-secondary">
                    {[d.pemilik, d.rt, d.whatsapp].filter(Boolean).join(' · ')}
                    {d.produk ? `\n${d.produk}` : ''}
                  </p>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                <Button
                  size="sm"
                  icon={<Plus />}
                  disabled={proses}
                  onClick={async () => {
                    setProses(true)
                    const ok = await setProduk((p) => [
                      {
                        id: newId(),
                        nama: d.namaUsaha,
                        gmaps: d.gmaps ?? '',
                        aktif: false,
                        menunggu: true,
                      },
                      ...p,
                    ])
                    // Pendaftaran baru dihapus setelah UMKM-nya benar-benar tersimpan
                    if (ok) await setDaftar((p) => p.filter((x) => x.id !== d.id))
                    setProses(false)
                    if (ok) navigate('/admin/umkm')
                  }}
                >
                  Jadikan UMKM
                </Button>
                <IconButton tone="danger" aria-label="Hapus pendaftaran" onClick={() => setDaftar((p) => p.filter((x) => x.id !== d.id))}>
                  <Trash2 />
                </IconButton>
              </div>
            </div>
          ))}
        </div>
      )}
    </AdminPage>
  )
}
