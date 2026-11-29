import { useSearchParams } from 'react-router-dom'
import { PageHero } from '../../components/layout/PageHero'
import { Section } from '../../components/layout/Section'
import { SearchInput } from '../../components/ui/Form'
import { NewsCard, ProductCard } from '../../components/ui/Cards'
import { Badge } from '../../components/ui/Badge'
import { useBerita, useProduk } from '../../data/hooks'
import { titikPeta } from '../../data/content'
import { formatTanggal } from '../../lib/format'
import { Link } from 'react-router-dom'

export default function Cari() {
  const [params, setParams] = useSearchParams()
  const q = params.get('q') ?? ''
  const s = q.trim().toLowerCase()
  const [berita] = useBerita()
  const [produk] = useProduk()

  const hitBerita = s
    ? berita.filter((b) => b.status === 'Terbit' && `${b.judul} ${b.ringkasan} ${b.kategori}`.toLowerCase().includes(s))
    : []
  const hitProduk = s
    ? produk.filter((p) => p.aktif && `${p.nama} ${p.kategori} ${p.pemilik}`.toLowerCase().includes(s))
    : []
  const hitTempat = s ? titikPeta.filter((t) => `${t.nama} ${t.kategori}`.toLowerCase().includes(s)) : []
  const total = hitBerita.length + hitProduk.length + hitTempat.length

  return (
    <>
      <PageHero eyebrow="Pencarian" title="Hasil" accent="pencarian" description="Cari berita, produk UMKM, atau tempat di dusun.">
        <SearchInput
          className="w-full max-w-[620px]"
          placeholder="Cari berita, produk UMKM, atau tempat…"
          aria-label="Cari"
          defaultValue={q}
          onKeyDown={(e) => {
            if (e.key === 'Enter') setParams({ q: (e.target as HTMLInputElement).value })
          }}
        />
      </PageHero>
      <Section>
        {!s ? (
          <p className="text-body-lg text-fg-secondary">Ketik kata kunci lalu tekan Enter.</p>
        ) : total === 0 ? (
          <p className="text-body-lg text-fg-secondary">Tidak ada hasil untuk “{q}”.</p>
        ) : (
          <div className="flex flex-col gap-12">
            {hitBerita.length > 0 && (
              <div>
                <h2 className="mb-6 text-h2 text-fg">Kabar ({hitBerita.length})</h2>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {hitBerita.map((b) => (
                    <NewsCard key={b.id} to={`/kabar/${b.id}`} title={b.judul} excerpt={b.ringkasan} date={formatTanggal(b.tanggal)} category={b.kategori} photo={b.foto} />
                  ))}
                </div>
              </div>
            )}
            {hitProduk.length > 0 && (
              <div>
                <h2 className="mb-6 text-h2 text-fg">Produk UMKM ({hitProduk.length})</h2>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {hitProduk.map((p) => (
                    <ProductCard key={p.id} name={p.nama} category={p.kategori} owner={p.pemilik} rt={p.rt} price={p.harga} priceFrom={p.hargaMulai} whatsapp={p.whatsapp} photo={p.foto} />
                  ))}
                </div>
              </div>
            )}
            {hitTempat.length > 0 && (
              <div>
                <h2 className="mb-6 text-h2 text-fg">Tempat ({hitTempat.length})</h2>
                <div className="flex flex-wrap gap-3">
                  {hitTempat.map((t) => (
                    <Link key={t.nama} to="/peta" className="inline-flex items-center gap-2 rounded-full border border-line bg-glass px-4 py-2 text-body-sm text-fg hover:bg-subtle">
                      {t.nama} <Badge tone="neutral" dot={false}>{t.kategori}</Badge>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </Section>
    </>
  )
}
