import { useSearchParams } from 'react-router-dom'
import { PageHero } from '../../components/layout/PageHero'
import { Section } from '../../components/layout/Section'
import { SearchInput } from '../../components/ui/Form'
import { NewsCard, UmkmCard } from '../../components/ui/Cards'
import { Badge } from '../../components/ui/Badge'
import { useBerita, usePeta, usePotensi, useProduk, useProfil } from '../../data/hooks'
import { formatTanggal } from '../../lib/format'
import { Link } from 'react-router-dom'

const sapaan = new Set(['pak', 'bapak', 'bpk', 'bu', 'ibu'])

/** Semua kata harus ada. Sapaan diabaikan ("pak saptono" = "saptono"). Kata kunci kosong cocok dengan semuanya. */
function buatPencocok(q: string) {
  const semua = q.toLowerCase().split(/\s+/).filter(Boolean)
  const inti = semua.filter((k) => !sapaan.has(k))
  const kata = inti.length > 0 ? inti : semua
  return (...teks: (string | undefined)[]) => {
    const isi = teks.join(' ').toLowerCase()
    return kata.every((k) => isi.includes(k))
  }
}

type Hasil = { nama: string; label: string; to: string }

function DaftarHasil({ judul, hasil }: { judul: string; hasil: Hasil[] }) {
  if (hasil.length === 0) return null
  return (
    <div>
      <h2 className="mb-6 text-h2 text-fg">
        {judul} ({hasil.length})
      </h2>
      <div className="flex flex-wrap gap-3">
        {hasil.map((h) => (
          <Link
            key={h.nama + h.label}
            to={h.to}
            className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-xl border border-line bg-glass px-4 py-2 text-body-sm text-fg hover:bg-subtle"
          >
            {h.nama}
            {h.label && (
              <Badge tone="neutral" dot={false}>
                {h.label}
              </Badge>
            )}
          </Link>
        ))}
      </div>
    </div>
  )
}

export default function Cari() {
  const [params, setParams] = useSearchParams()
  const q = params.get('q') ?? ''
  const s = q.trim().toLowerCase()
  const [berita] = useBerita()
  const [produk] = useProduk()
  const [peta] = usePeta()

  const [potensi] = usePotensi()
  const [profil] = useProfil()

  // Tanpa kata kunci, semua isi website ditampilkan supaya halaman tidak kosong
  const cocok = buatPencocok(s)
  const hitBerita = berita.filter((b) => b.status === 'Terbit' && cocok(b.judul, b.ringkasan, b.kategori))
  const hitProduk = produk.filter((p) => p.aktif && cocok(p.nama, 'umkm'))
  const hitTempat: Hasil[] = peta.titik
    .filter((t) => cocok(t.nama, t.kategori, t.keterangan))
    .map((t) => ({ nama: t.nama, label: t.kategori, to: '/peta' }))

  const u = potensi.unggulan
  const hitPotensi: Hasil[] = [
    { nama: u.kartuJudul || `${u.judul} ${u.aksen}`.trim(), label: u.kategori, isi: `${u.judul} ${u.aksen} ${u.deskripsi}` },
    ...potensi.daftar.map((d) => ({ nama: d.judul, label: 'Potensi', isi: d.deskripsi })),
  ]
    .filter((x) => x.nama && cocok(x.nama, x.label, x.isi, 'potensi'))
    .map(({ nama, label }) => ({ nama, label, to: '/potensi' }))

  // Pengurus di bagan struktur ada di halaman Profil; sisanya (mis. LPM) hanya tampil di Beranda
  const { kadus, rw, rt } = profil.struktur
  const diProfil = [kadus, ...rw, ...rt]
  const namaProfil = new Set(diProfil.map((o) => o.nama))
  const hitPengurus: Hasil[] = [
    ...diProfil.map((o) => ({ nama: o.nama, label: o.jabatan, to: '/profil' })),
    ...profil.pengurusBeranda.filter((o) => !namaProfil.has(o.nama)).map((o) => ({ nama: o.nama, label: o.jabatan, to: '/' })),
  ].filter((o) => o.nama && cocok(o.nama, o.label, 'pengurus'))

  const total = hitBerita.length + hitProduk.length + hitTempat.length + hitPotensi.length + hitPengurus.length

  return (
    <>
      <PageHero eyebrow="Pencarian" title="Hasil" accent="pencarian" description="Cari berita, UMKM, potensi, tempat, atau pengurus dusun.">
        <SearchInput
          className="w-full max-w-[620px]"
          placeholder="Cari berita, UMKM, atau tempat…"
          aria-label="Cari"
          key={q}
          defaultValue={q}
          onKeyDown={(e) => {
            if (e.key === 'Enter') setParams({ q: (e.target as HTMLInputElement).value })
          }}
        />
      </PageHero>
      <Section>
        {total === 0 ? (
          <p className="text-body-lg text-fg-secondary">{s ? `Tidak ada hasil untuk “${q}”.` : 'Belum ada data yang bisa dicari.'}</p>
        ) : (
          <div className="flex flex-col gap-12">
            {!s && <p className="text-body-lg text-fg-secondary">Menampilkan semua isi website. Ketik kata kunci untuk menyaring.</p>}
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
                <h2 className="mb-6 text-h2 text-fg">UMKM ({hitProduk.length})</h2>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {hitProduk.map((p) => (
                    <UmkmCard key={p.id} name={p.nama} gmaps={p.gmaps} photo={p.foto} />
                  ))}
                </div>
              </div>
            )}
            <DaftarHasil judul="Potensi" hasil={hitPotensi} />
            <DaftarHasil judul="Tempat" hasil={hitTempat} />
            <DaftarHasil judul="Pengurus" hasil={hitPengurus} />
          </div>
        )}
      </Section>
    </>
  )
}
