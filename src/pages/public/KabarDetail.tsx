import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { Section } from '../../components/layout/Section'
import { Badge } from '../../components/ui/Badge'
import { ButtonLink } from '../../components/ui/Button'
import { NewsCard } from '../../components/ui/Cards'
import { Photo } from '../../components/ui/PhotoPlaceholder'
import { useBerita } from '../../data/hooks'
import { formatTanggal } from '../../lib/format'
import { useFotoUrl } from '../../lib/media'
import type { FotoBerita } from '../../data/content'
import { menitBaca, tanggalPanjang } from './Kabar'

/** Satu baris pendek tanpa tanda baca di akhir = subjudul. */
const subjudul = (p: string) => p.length <= 80 && !p.includes('\n') && !/^[•[-]/.test(p) && /[\p{L}\p{N})]$/u.test(p)

/** Foto tambahan ditampilkan utuh (tidak dipotong). */
function FotoTambahan({ foto, keterangan }: FotoBerita) {
  const url = useFotoUrl(foto)
  if (url === '') return null
  return (
    <figure className="flex flex-col gap-2">
      {url ? (
        <img src={url} alt={keterangan || 'Foto kegiatan'} loading="lazy" className="w-full rounded-lg" />
      ) : (
        <div className="aspect-[4/3] w-full animate-pulse rounded-lg bg-muted" />
      )}
      {keterangan && <figcaption className="text-body-sm text-fg-secondary">{keterangan}</figcaption>}
    </figure>
  )
}

export default function KabarDetail() {
  const { id } = useParams()
  const [berita, , loaded] = useBerita()
  const b = berita.find((x) => x.id === id && x.status === 'Terbit')

  if (!b && !loaded) {
    return (
      <Section>
        <p className="text-body-lg text-fg-secondary" role="status">
          Memuat kabar…
        </p>
      </Section>
    )
  }
  if (!b) {
    return (
      <Section>
        <div className="flex flex-col items-start gap-6">
          <h1 className="text-h1 text-fg">Kabar tidak ditemukan</h1>
          <p className="text-body-lg text-fg-secondary">Mungkin kabar ini sudah dihapus atau belum diterbitkan.</p>
          <ButtonLink to="/kabar" variant="secondary" icon={<ArrowLeft />}>
            Kembali ke Kabar Dusun
          </ButtonLink>
        </div>
      </Section>
    )
  }

  const lain = berita
    .filter((x) => x.status === 'Terbit' && x.id !== b.id)
    .sort((x, y) => y.tanggal.localeCompare(x.tanggal))
    .slice(0, 3)

  return (
    <>
      <Section>
        <article className="mx-auto flex max-w-[800px] flex-col gap-6">
          <Link to="/kabar" className="inline-flex items-center gap-2 text-body-sm font-medium text-fg-brand hover:underline">
            <ArrowLeft className="size-4" /> Kabar Dusun
          </Link>
          <div className="flex flex-wrap items-center gap-3">
            <Badge>{b.kategori}</Badge>
            <span className="text-body-sm text-fg-secondary">
              {tanggalPanjang(b.tanggal)} · {menitBaca(b.isi)} menit baca · {b.penulis}
            </span>
          </div>
          <h1 className="font-display text-[32px] leading-[40px] font-bold tracking-[-0.8px] text-fg md:text-h1">{b.judul}</h1>
          {b.foto && (
            <figure className="flex flex-col gap-2">
              <Photo src={b.foto} label="Foto kegiatan" rounded="rounded-xl" className="h-[260px] w-full md:h-[440px]" />
              {b.keteranganFoto && <figcaption className="text-body-sm text-fg-secondary">{b.keteranganFoto}</figcaption>}
            </figure>
          )}
          <div className="flex flex-col gap-4 text-body-lg text-fg">
            {b.isi.split(/\n{2,}/).map((p, i) =>
              subjudul(p.trim()) ? (
                <h2 key={i} className="mt-4 text-h3 text-fg">
                  {p}
                </h2>
              ) : (
                <p key={i} className="whitespace-pre-line">
                  {p}
                </p>
              ),
            )}
          </div>
          {b.galeri && b.galeri.length > 0 && (
            <div className="mt-2 grid items-start gap-6 sm:grid-cols-2">
              {b.galeri.map((g) => (
                <FotoTambahan key={g.foto} {...g} />
              ))}
            </div>
          )}
        </article>
      </Section>
      {lain.length > 0 && (
        <Section tone="subtle">
          <h2 className="mb-8 text-h2 text-fg">Kabar lainnya</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {lain.map((x) => (
              <NewsCard
                key={x.id}
                to={`/kabar/${x.id}`}
                title={x.judul}
                excerpt={x.ringkasan}
                date={formatTanggal(x.tanggal)}
                category={x.kategori}
                photo={x.foto}
              />
            ))}
          </div>
        </Section>
      )}
    </>
  )
}
