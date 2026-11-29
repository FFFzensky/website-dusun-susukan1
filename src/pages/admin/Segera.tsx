import { FileCode2 } from 'lucide-react'
import { AdminPage } from '../../components/admin/AdminLayout'
import { glassCard } from '../../components/ui/Cards'
import { cn } from '../../lib/cn'

/**
 * Menu admin yang belum punya desain di Figma (Potensi, Galeri, Pengurus).
 * Untuk sementara isinya diubah langsung di file kode yang disebutkan.
 */
export default function Segera({ title, file, isi }: { title: string; file: string; isi: string }) {
  return (
    <AdminPage title={title}>
      <div className={cn(glassCard, 'flex flex-col items-start gap-4 border-line p-6 md:p-8')}>
        <span className="flex size-12 items-center justify-center rounded-lg bg-accent-soft text-icon-brand">
          <FileCode2 className="size-6" />
        </span>
        <h2 className="text-h3 text-fg">Belum ada form untuk {title.toLowerCase()}</h2>
        <p className="max-w-[640px] text-body text-fg-secondary">
          Halaman ini belum ada di desain Figma. Untuk sementara, {isi} diubah langsung di file{' '}
          <code className="rounded bg-muted px-1.5 py-0.5 text-body-sm text-fg">{file}</code>. Foto bisa ditaruh di folder{' '}
          <code className="rounded bg-muted px-1.5 py-0.5 text-body-sm text-fg">public/images</code>.
        </p>
      </div>
    </AdminPage>
  )
}
