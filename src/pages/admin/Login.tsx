import { useRef, useState, type FormEvent } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { ArrowRight, Check, Lock, Moon, Sun } from 'lucide-react'
import { Logo } from '../../components/layout/Logo'
import { Button, IconButton } from '../../components/ui/Button'
import { TextField } from '../../components/ui/Form'
import { kirimResetSandi, login, useAuthReady, useSession } from '../../lib/auth'
import { firebaseAktif } from '../../lib/firebase'
import { useTheme } from '../../lib/theme'
import { useSitus } from '../../data/hooks'
import { cn } from '../../lib/cn'

export default function Login() {
  const session = useSession()
  const ready = useAuthReady()
  const navigate = useNavigate()
  const loc = useLocation()
  const { theme, setTheme } = useTheme()
  const [site] = useSitus()
  const [ingat, setIngat] = useState(true)
  const [error, setError] = useState('')
  const [proses, setProses] = useState(false)
  const [info, setInfo] = useState('')
  const formRef = useRef<HTMLFormElement>(null)

  const from = (loc.state as { from?: string } | null)?.from ?? '/admin'
  if (ready && session) return <Navigate to={from} replace />

  const lupaSandi = async () => {
    setError('')
    setInfo('')
    const err = await kirimResetSandi(String(new FormData(formRef.current!).get('user') ?? ''))
    if (err) setError(err)
    else setInfo('Kalau email itu terdaftar, link untuk membuat kata sandi baru sudah dikirim. Periksa juga folder spam.')
  }

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    setProses(true)
    setInfo('')
    setError('')
    const err = await login(String(f.get('user')), String(f.get('pass')), ingat)
    setProses(false)
    if (err) setError(err)
    else navigate(from, { replace: true })
  }

  return (
    <div className="flex min-h-dvh flex-col gap-4 bg-page p-4 lg:flex-row">
      <div className="relative flex flex-col justify-between gap-10 overflow-hidden rounded-xl bg-brand-strong p-8 md:p-12 lg:flex-1 dark:border dark:border-line">
        <Logo onDark />
        <div className="flex flex-col gap-4">
          <p className="font-display text-[36px] leading-[44px] font-bold tracking-[-1.3px] md:text-[52px] md:leading-[60px]">
            <span className="text-fg-on-dark">Kelola dusun,</span>
            <br />
            <span className="text-fg-on-brand-muted">dari mana saja.</span>
          </p>
          <p className="max-w-[560px] text-body md:text-body-lg text-fg-on-dark-muted">
            Panel admin website {site.namaDusun} — perbarui berita, produk UMKM, dan data penduduk dalam hitungan menit.
          </p>
        </div>
      </div>

      <div className="relative flex flex-1 items-center justify-center py-10">
        <IconButton
          className="absolute top-2 right-2 lg:top-6 lg:right-6"
          aria-label={theme === 'dark' ? 'Mode terang' : 'Mode gelap'}
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        >
          {theme === 'dark' ? <Sun /> : <Moon />}
        </IconButton>

        <form ref={formRef} onSubmit={submit} className="flex w-full max-w-[400px] flex-col gap-6">
          <span className="flex size-14 items-center justify-center rounded-lg bg-accent text-fg-on-accent">
            <Lock className="size-6" />
          </span>
          <div className="flex flex-col gap-2">
            <h1 className="font-display text-h1">
              <span className="text-fg">Masuk</span> <span className="text-fg-brand">admin</span>
            </h1>
            <p className="text-body text-fg-secondary">Khusus pengurus {site.namaDusun}.</p>
          </div>
          {firebaseAktif ? (
            <TextField label="Email" name="user" type="email" required autoComplete="username" placeholder="admin@email.com" />
          ) : (
            <TextField label="Nama pengguna" name="user" required autoComplete="username" placeholder="admin.susukan1" />
          )}
          <TextField
            label="Kata sandi"
            name="pass"
            type="password"
            required
            autoComplete="current-password"
            placeholder="••••••••••"
            error={error || undefined}
          />
          <div className="flex items-center justify-between gap-4">
            <label className="flex cursor-pointer items-center gap-2 text-body-sm text-fg">
              <input type="checkbox" className="peer sr-only" checked={ingat} onChange={(e) => setIngat(e.target.checked)} />
              <span
                className={cn(
                  'flex size-5 items-center justify-center rounded-[6px] border transition peer-focus-visible:outline-2 peer-focus-visible:outline-line-brand',
                  ingat ? 'border-transparent bg-accent text-fg-on-accent' : 'border-line bg-glass',
                )}
              >
                {ingat && <Check className="size-3.5" />}
              </span>
              Ingat saya
            </label>
            {firebaseAktif && (
              <button type="button" onClick={lupaSandi} className="text-body-sm font-medium text-fg-brand hover:underline">
                Lupa kata sandi?
              </button>
            )}
          </div>
          {info && (
            <p className="text-body-sm text-fg-secondary" role="status">
              {info}
            </p>
          )}
          <Button type="submit" icon={<ArrowRight />} className="w-full" disabled={proses || !ready}>
            {proses ? 'Memeriksa…' : 'Masuk'}
          </Button>
          <p className="text-center text-body-sm text-fg-secondary">
            Belum punya akun? Hubungi Kepala Dusun untuk dibuatkan akses.
          </p>
          {!firebaseAktif && (
            <p className="rounded-md bg-muted px-4 py-3 text-center text-body-sm text-fg-secondary">
              Mode demo — data hanya tersimpan di browser ini.
            </p>
          )}
        </form>
      </div>
    </div>
  )
}
