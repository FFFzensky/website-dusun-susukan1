import { useId, useState, type ComponentProps, type ReactNode } from 'react'
import { ChevronDown, Eye, EyeOff, Search } from 'lucide-react'
import { cn } from '../../lib/cn'

/** Kolom isian form: teks, area teks, pilihan. Focus = garis brand. */
const fieldBase =
  'w-full rounded-md border border-line bg-glass px-4 py-3 text-body text-fg outline-none transition placeholder:text-fg-secondary focus:border-[1.5px] focus:border-line-brand disabled:opacity-60'

type FieldShell = { label: string; helper?: ReactNode; className?: string; error?: string }

function Shell({ id, label, helper, error, className, children }: FieldShell & { id: string; children: ReactNode }) {
  return (
    <div className={cn('flex min-w-0 flex-col gap-2', className)}>
      <label htmlFor={id} className="text-body-sm font-medium text-fg">
        {label}
      </label>
      {children}
      {(error || helper) && (
        <p className={cn('text-body-sm', error ? 'text-fg-danger' : 'text-fg-secondary')}>{error ?? helper}</p>
      )}
    </div>
  )
}

export function TextField({ label, helper, error, className, ...rest }: FieldShell & ComponentProps<'input'>) {
  const id = useId()
  return (
    <Shell id={id} label={label} helper={helper} error={error} className={className}>
      <input id={id} className={fieldBase} {...rest} />
    </Shell>
  )
}

/** Kolom kata sandi dengan tombol untuk menampilkan / menyembunyikan isinya. */
export function PasswordField({ label, helper, error, className, ...rest }: FieldShell & Omit<ComponentProps<'input'>, 'type'>) {
  const id = useId()
  const [lihat, setLihat] = useState(false)
  return (
    <Shell id={id} label={label} helper={helper} error={error} className={className}>
      <div className="relative">
        <input id={id} type={lihat ? 'text' : 'password'} className={cn(fieldBase, 'pr-12')} {...rest} />
        <button
          type="button"
          onClick={() => setLihat((v) => !v)}
          aria-label={lihat ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
          aria-pressed={lihat}
          title={lihat ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
          className="absolute top-1/2 right-2 flex size-9 -translate-y-1/2 items-center justify-center rounded-md text-icon-secondary hover:bg-subtle hover:text-fg"
        >
          {lihat ? <EyeOff className="size-[18px]" aria-hidden /> : <Eye className="size-[18px]" aria-hidden />}
        </button>
      </div>
    </Shell>
  )
}

export function TextArea({ label, helper, error, className, rows = 5, ...rest }: FieldShell & ComponentProps<'textarea'>) {
  const id = useId()
  return (
    <Shell id={id} label={label} helper={helper} error={error} className={className}>
      <textarea id={id} rows={rows} className={cn(fieldBase, 'min-h-[160px] resize-y')} {...rest} />
    </Shell>
  )
}

export function SelectField({
  label,
  helper,
  error,
  className,
  options,
  ...rest
}: FieldShell & ComponentProps<'select'> & { options: readonly string[] }) {
  const id = useId()
  return (
    <Shell id={id} label={label} helper={helper} error={error} className={className}>
      <div className="relative">
        <select id={id} className={cn(fieldBase, 'appearance-none pr-11')} {...rest}>
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute top-1/2 right-4 size-[18px] -translate-y-1/2 text-icon-secondary" />
      </div>
    </Shell>
  )
}

/** Kolom pencarian pil. */
export function SearchInput({
  className,
  tone = 'glass',
  ...rest
}: ComponentProps<'input'> & { tone?: 'glass' | 'page' }) {
  return (
    <label
      className={cn(
        'flex min-h-11 items-center gap-2 rounded-md border border-line px-4 py-2.5 transition focus-within:border-line-brand',
        tone === 'glass' ? 'bg-glass' : 'bg-page',
        className,
      )}
    >
      <Search className="size-[18px] shrink-0 text-icon-secondary" aria-hidden />
      <input
        type="search"
        className="min-w-0 flex-1 bg-transparent text-body-sm text-fg outline-none placeholder:text-fg-secondary"
        {...rest}
      />
    </label>
  )
}
