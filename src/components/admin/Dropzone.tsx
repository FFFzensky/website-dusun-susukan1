import { useRef, useState } from 'react'
import { ClipboardPaste, ImagePlus, Upload, X } from 'lucide-react'
import { compressImage } from '../../lib/image'
import { simpanFoto, useFotoUrl } from '../../lib/media'
import { pesanError } from '../../lib/store'
import { cn } from '../../lib/cn'
import { bisaBacaClipboard, useBacaClipboard, useTempelFoto } from './tempelFoto'

function useUnggah(onChange: (ref: string | undefined) => void) {
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const baca = useBacaClipboard()
  const handle = async (file?: File) => {
    if (!file || busy) return
    setError('')
    setBusy(true)
    try {
      const data = await compressImage(file)
      onChange(await simpanFoto(data))
    } catch (e) {
      const err = e as Error & { code?: string }
      setError(err.code ? pesanError(err) : err.message || 'Gagal mengunggah foto.')
    } finally {
      setBusy(false)
    }
  }
  const tempel = async () => {
    setError('')
    try {
      await handle(await baca())
    } catch (e) {
      setError((e as Error).message)
    }
  }
  return { handle, tempel, error, busy }
}

/** Kotak unggah foto besar: seret file ke sini atau pilih file. */
export function Dropzone({
  label = 'Foto utama',
  value,
  onChange,
}: {
  label?: string
  value?: string
  onChange: (ref: string | undefined) => void
}) {
  const input = useRef<HTMLInputElement>(null)
  const [drag, setDrag] = useState(false)
  const { handle, tempel, error, busy } = useUnggah(onChange)
  const url = useFotoUrl(value)
  const kotak = useTempelFoto<HTMLDivElement>({ utama: true, kosong: !value, terima: handle })

  return (
    <div ref={kotak} className="flex flex-col gap-2">
      <span className="text-body-sm font-medium text-fg">{label}</span>
      {value ? (
        <div className="relative overflow-hidden rounded-lg border border-line bg-muted">
          {url ? (
            <img src={url} alt="Pratinjau foto" className="max-h-[320px] w-full object-cover" />
          ) : (
            <div className="h-[200px] animate-pulse" />
          )}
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
          disabled={busy}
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
              'Mengunggah foto…'
            ) : (
              <>
                Seret foto ke sini, tempel dengan <span className="font-semibold">Ctrl+V</span>, atau{' '}
                <span className="font-semibold text-fg-brand">pilih file</span>
              </>
            )}
          </span>
          <span className="text-body-sm text-fg-secondary">JPG, PNG, atau WebP. Foto otomatis diubah ke WebP. Disarankan foto mendatar.</span>
        </button>
      )}
      {!value && bisaBacaClipboard && (
        <button
          type="button"
          onClick={tempel}
          disabled={busy}
          className="inline-flex items-center gap-2 self-start py-1 text-body-sm font-medium text-fg-brand hover:underline disabled:opacity-50"
        >
          <ClipboardPaste className="size-4" aria-hidden /> Tempel gambar yang sudah disalin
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

/** Kolom foto kecil (untuk daftar pengurus, galeri, dll). */
export function FotoKecil({
  label,
  value,
  onChange,
  round = false,
}: {
  label: string
  value?: string
  onChange: (ref: string | undefined) => void
  round?: boolean
}) {
  const input = useRef<HTMLInputElement>(null)
  const { handle, tempel, error, busy } = useUnggah(onChange)
  const url = useFotoUrl(value)
  const kotak = useTempelFoto<HTMLDivElement>({ utama: false, kosong: !value, terima: handle })
  return (
    <div ref={kotak} className="flex items-center gap-3">
      <button
        type="button"
        onClick={() => input.current?.click()}
        disabled={busy}
        aria-label={`${value ? 'Ganti' : 'Unggah'} ${label}`}
        className={cn(
          'flex size-16 shrink-0 items-center justify-center overflow-hidden border border-dashed border-line-brand bg-accent-soft text-icon-brand',
          round ? 'rounded-full' : 'rounded-md',
          busy && 'animate-pulse',
        )}
      >
        {url ? <img src={url} alt="" className="size-full object-cover" /> : <ImagePlus className="size-5" />}
      </button>
      <div className="flex min-w-0 flex-col gap-1 text-body-sm">
        <span className="font-medium text-fg">{label}</span>
        <span className="flex gap-3">
          <button type="button" className="font-medium text-fg-brand hover:underline" onClick={() => input.current?.click()}>
            {busy ? 'Mengunggah…' : value ? 'Ganti' : 'Unggah'}
          </button>
          {bisaBacaClipboard && (
            <button
              type="button"
              className="font-medium text-fg-brand hover:underline disabled:opacity-50"
              title="Tempel gambar yang sudah disalin (atau arahkan kursor ke sini lalu Ctrl+V)"
              disabled={busy}
              onClick={tempel}
            >
              Tempel
            </button>
          )}
          {value && (
            <button type="button" className="font-medium text-fg-danger hover:underline" onClick={() => onChange(undefined)}>
              Hapus
            </button>
          )}
        </span>
        {error && <span className="text-fg-danger">{error}</span>}
      </div>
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
    </div>
  )
}
