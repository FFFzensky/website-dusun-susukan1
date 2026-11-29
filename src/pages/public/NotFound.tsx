import { Home } from 'lucide-react'
import { Section } from '../../components/layout/Section'
import { ButtonLink } from '../../components/ui/Button'

export default function NotFound() {
  return (
    <Section>
      <div className="flex flex-col items-start gap-6 py-10">
        <p className="text-caption text-fg-brand">404</p>
        <h1 className="text-h1 text-fg">Halaman tidak ditemukan</h1>
        <p className="text-body-lg text-fg-secondary">Alamat yang Anda buka tidak ada atau sudah dipindah.</p>
        <ButtonLink to="/" icon={<Home />}>
          Ke Beranda
        </ButtonLink>
      </div>
    </Section>
  )
}
