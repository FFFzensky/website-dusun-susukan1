import { useState, type FormEvent } from 'react'
import { ArrowUpRight, Clock, MapPin, MessageCircle, Phone, Send } from 'lucide-react'
import { PageHero } from '../../components/layout/PageHero'
import { Section } from '../../components/layout/Section'
import { Button, ButtonA } from '../../components/ui/Button'
import { InfoCard, glassCard } from '../../components/ui/Cards'
import { SelectField, TextArea, TextField } from '../../components/ui/Form'
import { Toast } from '../../components/ui/Modal'
import { useSitus } from '../../data/hooks'
import { tambahItem } from '../../lib/store'
import { cn } from '../../lib/cn'
import { hariIni, waLink } from '../../lib/format'

const jenisPesan = ['Saran', 'Pertanyaan', 'Pengaduan', 'Lainnya'] as const

export default function Kontak() {
  const [site] = useSitus()
  const k = site.kontak
  const [pesan, setPesan] = useState('')
  const [toast, setToast] = useState<string | null>(null)
  const [kirim, setKirim] = useState(false)

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const f = new FormData(form)
    setKirim(true)
    try {
      await tambahItem('saran', {
        nama: String(f.get('nama') ?? '').slice(0, 80),
        kontak: String(f.get('wa') ?? '').slice(0, 30),
        pesan: `[${f.get('jenis')}] ${pesan}`.slice(0, 520),
        tanggal: hariIni(),
        dibaca: false,
      })
      form.reset()
      setPesan('')
      setToast('Pesan terkirim. Terima kasih!')
    } catch {
      setToast('Gagal mengirim. Periksa koneksi lalu coba lagi.')
    } finally {
      setKirim(false)
    }
  }

  return (
    <>
      <PageHero
        eyebrow="Kontak & layanan"
        title="Hubungi"
        accent="kami"
        description={`Pengurus ${site.namaDusun} siap membantu urusan surat pengantar, informasi, dan saran dari warga.`}
      />

      <Section>
        <div className="grid gap-4 md:grid-cols-3 md:gap-6">
          {k.whatsapp && (
            <a href={waLink(k.whatsapp)} target="_blank" rel="noreferrer" className="flex">
              <InfoCard icon={<MessageCircle />} title="WhatsApp Kadus" className="flex-1 transition hover:-translate-y-0.5">
                {k.telepon || k.whatsapp} — dibalas di jam layanan.
              </InfoCard>
            </a>
          )}
          {(k.alamatLengkap || k.alamat) && (
            <InfoCard icon={<MapPin />} title="Alamat">
              {k.alamatLengkap || k.alamat}
            </InfoCard>
          )}
          {k.jamLayanan && (
            <InfoCard icon={<Clock />} title="Jam layanan">
              {k.jamLayanan}. {k.jamLayananCatatan}
            </InfoCard>
          )}
        </div>

        <div className="mt-6 flex flex-col gap-6 lg:mt-12 lg:flex-row">
          <form id="saran" onSubmit={submit} className={cn(glassCard, 'flex flex-1 scroll-mt-28 flex-col gap-6 p-6 md:p-8')}>
            <h2 className="font-display font-bold">
              <span className="text-h2 text-fg">Kirim saran</span>{' '}
              <span className="text-[32px] leading-[40px] tracking-[-0.8px] text-fg-brand md:text-[40px] md:leading-[48px]">
                atau pertanyaan
              </span>
            </h2>
            <p className="text-body text-fg-secondary">Pesan akan diteruskan ke Kepala Dusun. Identitas Anda dijaga.</p>
            <div className="grid gap-4 sm:grid-cols-2">
              <TextField label="Nama" name="nama" required placeholder="Nama lengkap" autoComplete="name" />
              <TextField label="Nomor WhatsApp" name="wa" placeholder="08xx-xxxx-xxxx" inputMode="tel" />
            </div>
            <SelectField label="Jenis pesan" name="jenis" options={jenisPesan} />
            <TextArea
              label="Pesan"
              name="pesan"
              required
              maxLength={500}
              value={pesan}
              onChange={(e) => setPesan(e.target.value)}
              placeholder="Tulis pesan Anda di sini…"
              helper={`Maksimal 500 karakter. (${pesan.length}/500)`}
            />
            <Button type="submit" icon={<Send />} disabled={kirim} className="self-start">
              Kirim pesan
            </Button>
          </form>

          <div className="flex flex-col gap-6 lg:w-[480px] lg:shrink-0">
            <div className={cn(glassCard, 'flex flex-col gap-3 p-6 md:p-8')}>
              <h3 className="text-h3 text-fg">Nomor penting</h3>
              {site.nomorPenting.map((n) => (
                <div key={n.nama} className="flex items-center gap-3 rounded-md px-3 py-2">
                  <div className="flex min-w-0 flex-1 flex-col text-body-sm">
                    <span className="font-medium text-fg">{n.nama}</span>
                    <span className="text-fg-secondary">{n.nomor}</span>
                  </div>
                  <a
                    href={`tel:${n.nomor.replace(/[^\d+]/g, '')}`}
                    aria-label={`Telepon ${n.nama}`}
                    className="flex size-10 items-center justify-center rounded-full border border-line bg-glass text-icon-brand transition hover:bg-subtle"
                  >
                    <Phone className="size-[18px]" />
                  </a>
                </div>
              ))}
            </div>
            <div className={cn(glassCard, 'flex flex-col gap-4 p-6 md:p-8')}>
              <h3 className="text-h3 text-fg">Mengurus surat pengantar</h3>
              <ol className="flex flex-col gap-4">
                {site.langkahSurat.map((l, i) => (
                  <li key={l} className="flex items-center gap-3">
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-accent text-body-sm font-medium text-fg-on-accent">
                      {i + 1}
                    </span>
                    <span className="text-body text-fg">{l}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </Section>

      {site.websiteDesa && (
      <Section inner="pt-0 lg:pt-0">
        <div className="flex flex-col gap-6 rounded-xl bg-brand-strong p-8 md:p-12 lg:flex-row lg:items-center lg:justify-between lg:gap-8 dark:border dark:border-line">
          <div className="flex flex-1 flex-col gap-2">
            <h2 className="font-display font-bold">
              <span className="text-h2 text-fg-on-dark">Layanan resmi</span>{' '}
              <span className="text-[32px] leading-[40px] tracking-[-0.8px] text-fg-on-brand-muted md:text-[40px] md:leading-[48px]">
                desa
              </span>
            </h2>
            <p className="text-body md:text-body-lg text-fg-on-dark-muted">
              APBDes, PPID, dan pengurusan surat resmi ada di website {site.desa || 'desa'}.
            </p>
          </div>
          <ButtonA href={site.websiteDesa} target="_blank" rel="noreferrer" variant="onDark" icon={<ArrowUpRight />} className="self-start lg:self-auto">
            Kunjungi website desa
          </ButtonA>
        </div>
      </Section>
      )}
      <Toast message={toast} onDone={() => setToast(null)} />
    </>
  )
}
