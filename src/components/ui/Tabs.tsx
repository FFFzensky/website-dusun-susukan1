import { cn } from '../../lib/cn'

/** Tab/filter segmen (Semua, Terbit, Draf; Pendidikan, Pekerjaan, dst). */
export function Tabs<T extends string>({
  items,
  value,
  onChange,
  className,
  label,
}: {
  items: readonly T[] | readonly { readonly value: T; readonly label: string }[]
  value: T
  onChange: (v: T) => void
  className?: string
  label?: string
}) {
  const list = (items as ReadonlyArray<T | { value: T; label: string }>).map((i) =>
    typeof i === 'string' ? { value: i as T, label: i as string } : i,
  )
  return (
    <div
      role="tablist"
      aria-label={label}
      className={cn('inline-flex w-fit max-w-full gap-1 overflow-x-auto rounded-md bg-subtle p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden', className)}
    >
      {list.map((it) => {
        const active = it.value === value
        return (
          <button
            key={it.value}
            role="tab"
            type="button"
            aria-selected={active}
            onClick={() => onChange(it.value)}
            className={cn(
              'min-h-10 shrink-0 rounded-[8px] border px-4 py-2 text-body-sm font-semibold whitespace-nowrap transition',
              active
                ? 'border-line bg-glass text-fg shadow-[0px_10px_14px_rgba(23,33,28,0.06),0px_2px_3px_rgba(23,33,28,0.04)]'
                : 'border-transparent text-fg-secondary hover:text-fg',
            )}
          >
            {it.label}
          </button>
        )
      })}
    </div>
  )
}
