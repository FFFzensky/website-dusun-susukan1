import { useEffect, type ReactNode } from 'react'
import { X } from 'lucide-react'
import { IconButton } from './Button'

export function Modal({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean
  onClose: () => void
  title: string
  children: ReactNode
}) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [open, onClose])

  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 p-0 sm:items-center sm:p-6" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[92vh] w-full max-w-[640px] overflow-y-auto rounded-t-xl border border-line-glass bg-page p-6 shadow-raised sm:rounded-xl md:p-8"
      >
        <div className="mb-6 flex items-start justify-between gap-4">
          <h2 className="font-display text-[24px] leading-[32px] font-bold tracking-[-0.45px] text-fg md:text-h2">{title}</h2>
          <IconButton onClick={onClose} aria-label="Tutup">
            <X />
          </IconButton>
        </div>
        {children}
      </div>
    </div>
  )
}

/** Notifikasi kecil di pojok bawah. */
export function Toast({ message, onDone }: { message: string | null; onDone: () => void }) {
  useEffect(() => {
    if (!message) return
    const t = setTimeout(onDone, 3200)
    return () => clearTimeout(t)
  }, [message, onDone])
  if (!message) return null
  return (
    <div
      role="status"
      className="fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 rounded-full bg-fg px-5 py-3 text-body-sm font-medium text-page shadow-raised"
    >
      {message}
    </div>
  )
}
