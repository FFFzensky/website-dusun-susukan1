import { useMemo, useState, type FormEvent } from 'react'
import { ArrowRight, ArrowUpRight, Plus } from 'lucide-react'
import { PageHero } from '../../components/layout/PageHero'
import { Section } from '../../components/layout/Section'
import { SectionHeader } from '../../components/ui/SectionHeader'
import { Badge } from '../../components/ui/Badge'
import { Button, ButtonLink } from '../../components/ui/Button'
import { PotensiCard, ProductCard, glassCard } from '../../components/ui/Cards'
import { Photo } from '../../components/ui/PhotoPlaceholder'
import { Tabs } from '../../components/ui/Tabs'
import { SearchInput, TextArea, TextField } from '../../components/ui/Form'
import { Modal, Toast } from '../../components/ui/Modal'
import { kategoriProduk } from '../../data/content'
import { usePotensi, useProduk, useSitus } from '../../data/hooks'
import { tambahItem } from '../../lib/store'
import { cn } from '../../lib/cn'
import { hariIni } from '../../lib/format'

const PAGE = 8

export default function Potensi() {
  const [pot] = usePotensi()
  const u = pot.unggulan
  const adaUnggulan = !!(u.judul || u.aksen)
  return (
    <>
      <PageHero
        eyebrow="Potensi & UMKM"
        title="Potensi &"
        accent="UMKM"
        description="Kekayaan alam Susukan 1 dan produk buatan tangan warganya — dipesan langsung dari pembuatnya."
      />

      {(adaUnggulan || pot.daftar.length > 0) && (
      <Section>
        <SectionHeader eyebrow="Potensi unggulan" title="Yang membuat" accent="kami bangga" />
        {adaUnggulan && (
        <div className={cn(glassCard, 'mt-8 flex flex-col gap-6 p-2 md:mt-12 lg:flex-row lg:items-center lg:gap-8')}>
          <Photo src={u.foto} label={u.fotoLabel} className="h-[260px] w-full md:h-[420px] lg:w-[680px] lg:shrink-0" />
          <div className="flex flex-1 flex-col items-start gap-6 p-4 lg:p-0 lg:pr-12">
            {u.kategori && <Badge>{u.kategori}</Badge>}
            <h3 className="font-display text-[30px] leading-[38px] font-bold tracking-[-0.8px] md:text-h1">
              <span className="text-fg">{u.judul}</span> <span className="text-fg-brand">{u.aksen}</span>
            </h3>
            <p className="text-body md:text-body-lg text-fg-secondary">{u.deskripsi}</p>
            <div className="flex flex-wrap gap-8">
              {u.fakta.map((f) => (
                <div key={f.label} className="flex flex-col gap-1">
                  <span className="text-stat text-fg">{f.nilai}</span>
                  <span className="text-body-sm text-fg-secondary">{f.label}</span>
                </div>
              ))}
            </div>
            <ButtonLink to="/kabar" variant="secondary" size="sm" icon={<ArrowUpRight />}>
              Selengkapnya
            </ButtonLink>
          </div>
        </div>
        )}
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {pot.daftar.map((p) => (
            <PotensiCard key={p.judul} title={p.judul} description={p.deskripsi} photo={p.foto} photoLabel={p.fotoLabel} to="/kabar" />
          ))}
        </div>
      </Section>
      )}

      <Katalog />
      <DaftarkanUsaha />
    </>
  )
}

function Katalog() {
  const [produk] = useProduk()
  const [kat, setKat] = useState<string>('Semua')
  const [q, setQ] = useState('')
  const [limit, setLimit] = useState(PAGE)

  const list = useMemo(() => {
    const s = q.trim().toLowerCase()
    return produk.filter(
      (p) =>
        p.aktif &&
        (kat === 'Semua' || p.kategori === kat) &&
        (!s || `${p.nama} ${p.pemilik} ${p.kategori}`.toLowerCase().includes(s)),
    )
  }, [produk, kat, q])

  return (
    <Section tone="subtle" id="katalog">
      <SectionHeader
        eyebrow="Beli dari dusun"
        title="Katalog"
        accent="UMKM"
        description="Pesan langsung ke pembuatnya lewat WhatsApp — tanpa perantara."
      />
      <div className="mt-8 mb-8 flex flex-col gap-4 md:mt-12 md:flex-row md:items-center md:justify-between">
        <Tabs
          label="Kategori produk"
          items={['Semua', ...kategoriProduk]}
          value={kat}
          onChange={(v) => {
            setKat(v)
            setLimit(PAGE)
          }}
        />
        <SearchInput
          placeholder="Cari produk…"
          aria-label="Cari produk"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          className="md:w-[228px]"
        />
      </div>
      {list.length === 0 ? (
        <p className="rounded-xl border border-dashed border-line p-10 text-center text-body text-fg-secondary">
          {produk.some((p) => p.aktif) ? 'Belum ada produk yang cocok.' : 'Belum ada produk.'}
        </p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {list.slice(0, limit).map((p) => (
            <ProductCard
              key={p.id}
              name={p.nama}
              category={p.kategori}
              owner={p.pemilik}
              rt={p.rt}
              price={p.harga}
              priceFrom={p.hargaMulai}
              whatsapp={p.whatsapp}
              photo={p.foto}
            />
          ))}
        </div>
      )}
      {list.length > limit && (
        <div className="mt-10 flex justify-center">
          <Button variant="secondary" icon={<ArrowRight />} onClick={() => setLimit((l) => l + PAGE)}>
            Muat lebih banyak
          </Button>
        </div>
      )}
    </Section>
  )
}

function DaftarkanUsaha() {
  const [open, setOpen] = useState(false)
  const [toast, setToast] = useState<string | null>(null)
  const [site] = useSitus()
  const [kirim, setKirim] = useState(false)

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    setKirim(true)
    try {
      await tambahItem('pendaftaran', {
        namaUsaha: String(f.get('namaUsaha') ?? '').slice(0, 120),
        pemilik: String(f.get('pemilik') ?? '').slice(0, 80),
        rt: String(f.get('rt') ?? '').slice(0, 20),
        whatsapp: String(f.get('whatsapp') ?? '').slice(0, 30),
        produk: String(f.get('produk') ?? '').slice(0, 1000),
        tanggal: hariIni(),
      })
      setOpen(false)
      setToast('Terima kasih! Data usaha terkirim ke admin dusun.')
    } catch {
      setToast('Gagal mengirim. Periksa koneksi lalu coba lagi.')
    } finally {
      setKirim(false)
    }
  }

  return (
    <Section inner="lg:py-16">
      <div className="flex flex-col gap-6 rounded-xl border border-line-glass bg-accent-soft p-8 md:p-12 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
        <div className="flex flex-1 flex-col gap-2">
          <h2 className="font-display font-bold">
            <span className="text-h2 text-fg">Punya usaha?</span>{' '}
            <span className="text-[32px] leading-[40px] tracking-[-0.8px] text-fg-brand md:text-[40px] md:leading-[48px]">
              tampilkan di sini.
            </span>
          </h2>
          <p className="text-body md:text-body-lg text-fg-secondary">
            Gratis untuk warga {site.namaDusun}. Kirim foto produk, harga, dan nomor WhatsApp ke admin dusun.
          </p>
        </div>
        <Button icon={<Plus />} onClick={() => setOpen(true)} className="self-start lg:self-auto">
          Daftarkan usaha
        </Button>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="Daftarkan usaha">
        <form onSubmit={submit} className="flex flex-col gap-4">
          <TextField label="Nama usaha / produk" name="namaUsaha" required placeholder="mis. Keripik Singkong Bu Sri" />
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField label="Nama pemilik" name="pemilik" required placeholder="Nama lengkap" />
            <TextField label="RT" name="rt" required placeholder="mis. RT 02" />
          </div>
          <TextField label="Nomor WhatsApp" name="whatsapp" required inputMode="tel" placeholder="08xx-xxxx-xxxx" />
          <TextArea
            label="Produk & harga"
            name="produk"
            required
            placeholder="Ceritakan produk Anda dan kisaran harganya…"
            helper="Foto produk bisa dikirim langsung lewat WhatsApp ke admin."
          />
          <Button type="submit" className="self-start" disabled={kirim}>
            {kirim ? 'Mengirim…' : 'Kirim pendaftaran'}
          </Button>
        </form>
      </Modal>
      <Toast message={toast} onDone={() => setToast(null)} />
    </Section>
  )
}
