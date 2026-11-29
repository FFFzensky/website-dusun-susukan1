import { useRef, useState } from 'react'
import { Upload, X } from 'lucide-react'
import { compressImage } from '../../lib/image'
import { cn } from '../../lib/cn'

/** Kotak unggah foto: seret file ke sini atau pilih file. */
export function Dropzone({
  label = 'Foto utama',
  value,
  onChange,
}: {
  label?: string
  value?: string
  onChange: (dataUrl: string | undefined) => void
}) {
  const input = useRef<HTMLInputElement>(null)
  const [drag, setDrag] = useState(false)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const handle = async (file?: File) => {
    if (!file) return
    setError('')
    setBusy(true)
    try {
      onChange(await compressImage(file))
    } catch (e) {
      setError((e as Error).message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <span className="text-body-sm font-medium text-fg">{label}</span>
      {value ? (
        <div className="relative overflow-hidden rounded-lg border border-line">
          <img src={value} alt="Pratinjau foto" className="max-h-[320px] w-full object-cover" />
          <button
            type="button"
            onClick={() => onChange(undefined)}
            className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-black/60 px-3 py-1.5 text-body-sm font-medium text-white"
          >
            <X className="size-4" /> Ganti foto
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => input.current?.click()}
          onDragOver={(e) => {
            e.preventDefault()
            setDrag(true)
          }}
          onDragLeave={() => setDrag(false)}
          onDrop={(e) => {
            e.preventDefault()
            setDrag(false)
            handle(e.dataTransfer.files[0])
          }}
          className={cn(
            'flex w-full flex-col items-center gap-3 rounded-lg border-[1.5px] border-dashed border-line-brand bg-accent-soft p-8 text-center transition',
            drag && 'brightness-95',
          )}
        >
          <span className="flex size-12 items-center justify-center rounded-full bg-accent text-fg-on-accent">
            <Upload className="size-[22px]" />
          </span>
          <span className="text-body text-fg">
            {busy ? (
              'Memproses foto…'
            ) : (
              <>
                Seret foto ke sini atau <span className="font-semibold text-fg-brand">pilih file</span>
              </>
            )}
          </span>
          <span className="text-body-sm text-fg-secondary">JPG atau PNG. Foto otomatis dikecilkan. Disarankan foto mendatar.</span>
        </button>
      )}
      <input
        ref={input}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        className="hidden"
        onChange={(e) => {
          handle(e.target.files?.[0])
          e.target.value = ''
        }}
      />
      {error && <p className="text-body-sm text-fg-danger">{error}</p>}
    </div>
  )
}
