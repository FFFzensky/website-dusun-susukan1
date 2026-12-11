import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Eye, MessageCircle, Newspaper, Pencil, Plus, ShoppingBag, Upload, User, Users } from 'lucide-react'
import { AdminTopbar } from '../../components/admin/AdminLayout'
import { IsiDataDusun } from '../../components/admin/IsiDataDusun'
import { Badge } from '../../components/ui/Badge'
import { ButtonLink } from '../../components/ui/Button'
import { StatCard, glassCard } from '../../components/ui/Cards'
import { Photo } from '../../components/ui/PhotoPlaceholder'
import { Tabs } from '../../components/ui/Tabs'
import { useSemuaBerita, useProduk, useSaran } from '../../data/hooks'
import { useSession } from '../../lib/auth'
import { cn } from '../../lib/cn'
import { formatNumber, formatTanggal, hariIni } from '../../lib/format'
import { useKunjungan } from '../../lib/kunjungan'

type Rentang = '7 hari' | '30 hari' | '12 bulan'
const HARI = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab']

/** Tanggal `n` hari sebelum `iso`. */
function mundur(iso: string, n: number) {
  const d = new Date(iso + 'T00:00:00Z')
  d.setUTCDate(d.getUTCDate() - n)
  return d.toISOString().slice(0, 10)
}

/** Bulan ("2026-12") `n` bulan sebelum `iso`. */
function mundurBulan(iso: string, n: number) {
  const d = new Date(iso.slice(0, 7) + '-01T00:00:00Z')
  d.setUTCMonth(d.getUTCMonth() - n)
  return d.toISOString().slice(0, 7)
}

const urut = (n: number) => Array.from({ length: n }, (_, i) => n - 1 - i)

function grafikKunjungan(data: Record<string, number>, rentang: Rentang): { l: string; v: number }[] {
  const ini = hariIni()
  if (rentang === '7 hari')
    return urut(7).map((n) => {
      const t = mundur(ini, n)
      return { l: HARI[new Date(t + 'T00:00:00Z').getUTCDay()], v: data[t] ?? 0 }
    })
  if (rentang === '30 hari')
    // 6 batang, masing-masing 5 hari; labelnya hari pertama
    return urut(6).map((n) => {
      const hari = urut(5).map((k) => mundur(ini, n * 5 + k))
      return { l: formatTanggal(hari[0]).split(' ').slice(0, 2).join(' '), v: hari.reduce((s, t) => s + (data[t] ?? 0), 0) }
    })
  return urut(12).map((n) => {
    const b = mundurBulan(ini, n)
    return { l: formatTanggal(b + '-01').split(' ')[1], v: totalBulan(data, b) }
  })
}

function totalBulan(data: Record<string, number>, bulan: string) {
  return Object.entries(data).reduce((s, [t, v]) => (t.startsWith(bulan) ? s + v : s), 0)
}

function sapaan() {
  const h = new Date().getHours()
  if (h < 11) return 'Selamat pagi,'
  if (h < 15) return 'Selamat siang,'
  if (h < 18) return 'Selamat sore,'
  return 'Selamat malam,'
}

export default function Dasbor() {
  const session = useSession()
  const [berita] = useSemuaBerita()
  const [produk] = useProduk()
  const [saran] = useSaran()
  const [rentang, setRentang] = useState<Rentang>('7 hari')

  const terbit = berita.filter((b) => b.status === 'Terbit').length
  const unread = saran.filter((s) => !s.dibaca).length
  const kunjungan = useKunjungan()
  const data = grafikKunjungan(kunjungan, rentang)
  const max = Math.max(1, ...data.map((d) => d.v))
  const bulanIni = totalBulan(kunjungan, hariIni().slice(0, 7))
  const bulanLalu = totalBulan(kunjungan, mundurBulan(hariIni(), 1))
  const terbaru = [...berita].sort((a, b) => b.tanggal.localeCompare(a.tanggal)).slice(0, 3)

  return (
    <>
      <AdminTopbar title="Dasbor" />
      <div className="flex flex-col gap-6 px-4 pt-6 pb-12 md:px-8 lg:pt-0">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-1">
            <h2 className="font-display text-[26px] leading-[34px] font-bold md:text-h2">
              <span className="tracking-[-0.6px] text-fg-brand">{sapaan()}</span>{' '}
              <span className="tracking-[-0.45px] text-fg">{session?.nama}</span>
            </h2>
            <p className="text-body text-fg-secondary">Berikut ringkasan website dusun.</p>
          </div>
          <div className="flex gap-3">
            <ButtonLink to="/admin/umkm?baru=1" variant="secondary" size="sm" icon={<Plus />}>
              Tambah UMKM
            </ButtonLink>
            <ButtonLink to="/admin/berita/tulis" size="sm" icon={<Plus />}>
              Tulis berita
            </ButtonLink>
          </div>
        </div>

        <IsiDataDusun />

        <div className="grid grid-cols-2 gap-4 md:gap-6 xl:grid-cols-4">
          <StatCard icon={<Eye />} value={formatNumber(bulanIni)} label="Kunjungan bulan ini" trend={`${formatNumber(bulanLalu)} bulan lalu`} />
          <StatCard icon={<Newspaper />} value={formatNumber(terbit)} label="Berita terbit" trend={`${berita.length - terbit} draf`} />
          <StatCard icon={<ShoppingBag />} value={formatNumber(produk.length)} label="UMKM" trend={`${produk.filter((p) => p.aktif).length} tampil`} />
          <StatCard icon={<MessageCircle />} value={formatNumber(saran.length)} label="Pesan masuk" trend={`${unread} belum dibaca`} />
        </div>

        <div className="flex flex-col gap-6 xl:flex-row">
          <div className={cn(glassCard, 'flex min-w-0 flex-1 flex-col gap-6 border-line p-6')}>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-col gap-1">
                <h3 className="text-h3 text-fg">Kunjungan website</h3>
                <p className="text-body-sm text-fg-secondary">Setiap pengunjung dihitung sekali sehari</p>
              </div>
              <Tabs<Rentang> label="Rentang waktu" items={['7 hari', '30 hari', '12 bulan']} value={rentang} onChange={setRentang} />
            </div>
            <div className="flex h-[260px] items-end gap-2 md:gap-4">
              {data.map((d) => {
                const top = d.v === max
                return (
                  <div key={d.l} className="flex min-w-0 flex-1 flex-col items-center gap-2">
                    {top && <Badge dot={false}>{formatNumber(d.v)}</Badge>}
                    <div
                      className={cn('w-full rounded-t-[12px] rounded-b-[4px] bg-accent', !top && 'opacity-[0.28]')}
                      style={{ height: Math.max(4, (d.v / max) * 200) }}
                      title={`${d.l}: ${d.v}`}
                    />
                    <span className="truncate text-body-sm text-fg-secondary">{d.l}</span>
                  </div>
                )
              })}
            </div>
          </div>

          <div className={cn(glassCard, 'flex flex-col gap-4 border-line p-6 xl:w-[380px] xl:shrink-0')}>
            <div className="flex items-center justify-between">
              <h3 className="text-h3 text-fg">Pesan masuk</h3>
              <Link to="/admin/pesan" className="text-body-sm font-medium text-fg-brand hover:underline">
                Lihat semua
              </Link>
            </div>
            {saran.length === 0 && (
              <p className="py-6 text-center text-body-sm text-fg-secondary">
                Belum ada pesan. Pesan dari formulir Kontak akan muncul di sini.
              </p>
            )}
            {saran.slice(0, 4).map((s) => (
              <Link key={s.id} to="/admin/pesan" className="flex items-center gap-3">
                <span
                  className={cn(
                    'flex size-10 shrink-0 items-center justify-center rounded-full text-body font-semibold',
                    s.dibaca ? 'bg-muted text-fg-secondary' : 'bg-accent-soft text-fg-brand',
                  )}
                >
                  {s.nama.charAt(0).toUpperCase() || '?'}
                </span>
                <span className="flex min-w-0 flex-1 flex-col text-body-sm">
                  <span className="font-medium text-fg">{s.nama}</span>
                  <span className="truncate text-fg-secondary">{s.pesan}</span>
                </span>
                <span className="flex flex-col items-end gap-1 text-body-sm text-fg-secondary">
                  {formatTanggal(s.tanggal)}
                  {!s.dibaca && <span className="size-2 rounded-full bg-accent" />}
                </span>
              </Link>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-6 xl:flex-row">
          <div className={cn(glassCard, 'flex min-w-0 flex-1 flex-col gap-2 border-line p-6')}>
            <div className="flex items-center justify-between pb-3">
              <h3 className="text-h3 text-fg">Berita terbaru</h3>
              <Link to="/admin/berita" className="text-body-sm font-medium text-fg-brand hover:underline">
                Kelola berita
              </Link>
            </div>
            {terbaru.map((b) => (
              <div key={b.id} className="flex items-center gap-4 border-t border-line p-3">
                <span className="hidden sm:contents">
                  <Photo src={b.foto} rounded="rounded-md" showIcon={false} className="h-10 w-14 shrink-0" />
                </span>
                <p className="line-clamp-2 min-w-0 flex-1 text-body-sm font-medium text-fg">{b.judul}</p>
                <span className="hidden md:contents">
                  <Badge tone="neutral" dot={false}>
                    {b.kategori}
                  </Badge>
                </span>
                <span className="hidden w-[90px] text-body-sm text-fg-secondary md:block">
                  {b.status === 'Terbit' ? formatTanggal(b.tanggal) : 'Belum terbit'}
                </span>
                <Badge tone={b.status === 'Terbit' ? 'lime' : 'neutral'}>{b.status}</Badge>
                <Link
                  to={`/admin/berita/${b.id}`}
                  aria-label={`Ubah ${b.judul}`}
                  className="flex size-11 shrink-0 items-center justify-center rounded-md border border-line bg-glass text-fg hover:bg-subtle"
                >
                  <Pencil className="size-[18px]" />
                </Link>
              </div>
            ))}
          </div>

          <div className={cn(glassCard, 'flex flex-col gap-3 border-line p-6 xl:w-[380px] xl:shrink-0')}>
            <h3 className="text-h3 text-fg">Aksi cepat</h3>
            {[
              { to: '/admin/penduduk', label: 'Perbarui data penduduk', icon: Users },
              { to: '/admin/galeri', label: 'Unggah foto galeri', icon: Upload },
              { to: '/admin/pengurus', label: 'Tambah pengurus', icon: User },
              { to: '/', label: 'Lihat website', icon: ArrowUpRight },
            ].map((a) => (
              <Link
                key={a.label}
                to={a.to}
                className="flex min-h-11 items-center justify-between gap-2 rounded-md border border-line bg-glass px-5 py-3 text-body font-semibold text-fg transition hover:bg-subtle"
              >
                {a.label}
                <a.icon className="size-[18px] text-icon-brand" aria-hidden />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
