import { useEffect, useState, type ReactNode } from 'react'
import { Link, NavLink, Navigate, Outlet, useLocation, useNavigate } from 'react-router-dom'
import {
  Bell,
  BookOpen,
  Image as ImageIcon,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageCircle,
  Moon,
  Newspaper,
  Settings,
  ShoppingBag,
  Sprout,
  Sun,
  User,
  Users,
  X,
  type LucideIcon,
} from 'lucide-react'
import { Logo } from '../layout/Logo'
import { IconButton } from '../ui/Button'
import { SearchInput } from '../ui/Form'
import { logout, useAuthReady, useSession } from '../../lib/auth'
import { useTheme } from '../../lib/theme'
import { useKontenSiap, useProduk, useSaran, useSemuaBerita } from '../../data/hooks'
import { cn } from '../../lib/cn'

type Item = { to: string; label: string; icon: LucideIcon; end?: boolean }

export const menuAdmin: Item[] = [
  { to: '/admin', label: 'Dasbor', icon: LayoutDashboard, end: true },
  { to: '/admin/berita', label: 'Berita', icon: Newspaper },
  { to: '/admin/umkm', label: 'UMKM', icon: ShoppingBag },
  { to: '/admin/profil', label: 'Profil Dusun', icon: BookOpen },
  { to: '/admin/potensi', label: 'Potensi', icon: Sprout },
  { to: '/admin/penduduk', label: 'Data Penduduk', icon: Users },
  { to: '/admin/galeri', label: 'Galeri', icon: ImageIcon },
  { to: '/admin/pengurus', label: 'Pengurus', icon: User },
  { to: '/admin/pesan', label: 'Pesan Masuk', icon: MessageCircle },
]
const menuSistem: Item[] = [{ to: '/admin/pengaturan', label: 'Pengaturan', icon: Settings }]

const bottomNav: Item[] = [
  { to: '/admin', label: 'Dasbor', icon: LayoutDashboard, end: true },
  { to: '/admin/berita', label: 'Berita', icon: Newspaper },
  { to: '/admin/umkm', label: 'UMKM', icon: ShoppingBag },
  { to: '/admin/penduduk', label: 'Penduduk', icon: Users },
]

function SideItem({ item, onClick }: { item: Item; onClick?: () => void }) {
  return (
    <NavLink
      to={item.to}
      end={item.end}
      onClick={onClick}
      className={({ isActive }) =>
        cn(
          'relative flex h-11 items-center gap-3 rounded-md border p-3 text-body-sm transition',
          // Halaman aktif: baris putih, huruf tebal, dan penanda kuning di kiri (bukan hanya beda warna)
          isActive
            ? 'border-line bg-glass font-bold text-fg before:absolute before:inset-y-2 before:left-0 before:w-1 before:rounded-r-[2px] before:bg-sun [&_svg]:text-icon-brand'
            : 'border-transparent font-medium text-fg-secondary hover:bg-muted hover:text-fg',
        )
      }
    >
      <item.icon className="size-5 shrink-0" aria-hidden />
      {item.label}
    </NavLink>
  )
}

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const session = useSession()
  const navigate = useNavigate()
  return (
    <div className="flex h-full flex-col gap-8 p-6">
      <Logo />
      <nav className="flex flex-col gap-1" aria-label="Menu admin">
        <p className="mb-1 text-caption text-fg-secondary">Menu</p>
        {menuAdmin.map((it) => (
          <SideItem key={it.to} item={it} onClick={onNavigate} />
        ))}
      </nav>
      <nav className="flex flex-col gap-1" aria-label="Sistem">
        <p className="mb-1 text-caption text-fg-secondary">Sistem</p>
        {menuSistem.map((it) => (
          <SideItem key={it.to} item={it} onClick={onNavigate} />
        ))}
      </nav>
      <div className="flex-1" />
      <div className="flex items-center gap-3 rounded-lg border border-line bg-glass p-3">
        <span className="size-10 shrink-0 rounded-full bg-muted" aria-hidden />
        <div className="flex min-w-0 flex-1 flex-col text-body-sm">
          <span className="truncate font-medium text-fg">{session?.nama}</span>
          <span className="truncate text-fg-secondary">Admin Dusun</span>
        </div>
        <IconButton
          aria-label="Keluar"
          title="Keluar"
          onClick={() => {
            logout().then(() => navigate('/admin/login'))
          }}
        >
          <LogOut />
        </IconButton>
      </div>
    </div>
  )
}

/** Topbar admin: breadcrumb, judul halaman, pencarian, mode gelap, notifikasi, avatar. */
export function AdminTopbar({ title, crumb, actions }: { title: string; crumb?: string; actions?: ReactNode }) {
  const { theme, setTheme } = useTheme()
  const [saran] = useSaran()
  const unread = saran.filter((s) => !s.dibaca).length
  const navigate = useNavigate()
  return (
    <div className="hidden items-center justify-between gap-6 px-8 py-6 lg:flex">
      <div className="flex min-w-0 flex-col gap-1">
        <p className="text-body-sm whitespace-pre text-fg-secondary">Admin  /  {crumb ?? title}</p>
        <h1 className="text-h2 text-fg">{title}</h1>
      </div>
      <div className="flex items-center gap-3">
        {actions}
        <SearchInput
          className="w-[300px]"
          placeholder="Cari berita…"
          aria-label="Cari berita"
          onKeyDown={(e) => {
            if (e.key === 'Enter') navigate(`/admin/berita?q=${encodeURIComponent((e.target as HTMLInputElement).value)}`)
          }}
        />
        <IconButton aria-label={theme === 'dark' ? 'Mode terang' : 'Mode gelap'} onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
          {theme === 'dark' ? <Sun /> : <Moon />}
        </IconButton>
        <Link
          to="/admin/pesan"
          aria-label={`Notifikasi${unread ? `, ${unread} pesan belum dibaca` : ''}`}
          className="relative flex size-11 items-center justify-center rounded-md border border-line bg-glass text-fg transition hover:bg-subtle"
        >
          <Bell className="size-[18px]" />
          {unread > 0 && <span className="absolute top-2 right-2 size-2 rounded-full bg-icon-danger" />}
        </Link>
        <span className="size-10 rounded-full bg-muted" aria-hidden />
      </div>
    </div>
  )
}

/** Topbar versi HP. */
function MobileTopbar({ onMenu }: { onMenu: () => void }) {
  const { theme, setTheme } = useTheme()
  return (
    <div className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-line bg-subtle px-4 py-3 lg:hidden">
      <Logo title="Admin Dusun" />
      <div className="flex gap-2">
        <IconButton aria-label={theme === 'dark' ? 'Mode terang' : 'Mode gelap'} onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
          {theme === 'dark' ? <Sun /> : <Moon />}
        </IconButton>
        <IconButton aria-label="Buka menu" onClick={onMenu}>
          <Menu />
        </IconButton>
      </div>
    </div>
  )
}

function BottomNav({ onMore }: { onMore: () => void }) {
  const item = (active: boolean) =>
    cn('flex w-16 flex-col items-center gap-1 text-[12px] leading-4 font-semibold', active ? 'text-fg-brand' : 'text-fg-secondary')
  const pill = (active: boolean) =>
    cn('flex h-[30px] w-12 items-center justify-center rounded-full [&_svg]:size-5', active && 'bg-accent-soft')
  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-30 flex justify-between border-t border-line bg-page px-3 pt-2 pb-[max(env(safe-area-inset-bottom),16px)] lg:hidden"
      aria-label="Navigasi admin"
    >
      {bottomNav.map((it) => (
        <NavLink key={it.to} to={it.to} end={it.end} className={({ isActive }) => item(isActive)}>
          {({ isActive }) => (
            <>
              <span className={pill(isActive)}>
                <it.icon aria-hidden />
              </span>
              {it.label}
            </>
          )}
        </NavLink>
      ))}
      <button type="button" onClick={onMore} className={item(false)}>
        <span className={pill(false)}>
          <Menu aria-hidden />
        </span>
        Lainnya
      </button>
    </nav>
  )
}

/**
 * Halaman admin baru dibuka setelah data dicocokkan dengan server. Tanpa ini, menyimpan
 * terlalu cepat bisa menimpa data asli dengan isian kosong.
 */
function IsiAdmin() {
  const konten = useKontenSiap().segar
  const berita = useSemuaBerita()[3]
  const produk = useProduk()[3]
  if (konten && berita && produk) return <Outlet />
  return (
    <p className="p-10 text-center text-body text-fg-secondary" role="status">
      Memuat data terbaru… Kalau lama, periksa koneksi internet lalu muat ulang halaman.
    </p>
  )
}

export function AdminLayout() {
  const session = useSession()
  const ready = useAuthReady()
  const loc = useLocation()
  const [drawer, setDrawer] = useState(false)
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [loc.pathname])

  if (!ready) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-page text-body text-fg-secondary" role="status">
        Memeriksa akun…
      </div>
    )
  }
  if (!session) return <Navigate to="/admin/login" replace state={{ from: loc.pathname }} />

  return (
    <div className="min-h-dvh bg-page lg:flex">
      <aside className="sticky top-0 hidden h-dvh w-[264px] shrink-0 overflow-y-auto border-r border-line bg-subtle lg:block">
        <SidebarContent />
      </aside>

      {drawer && (
        <div className="fixed inset-0 z-50 bg-black/40 lg:hidden" onClick={() => setDrawer(false)}>
          <aside
            className="h-full w-[min(300px,85vw)] overflow-y-auto border-r border-line bg-subtle"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-end px-4 pt-4">
              <IconButton aria-label="Tutup menu" onClick={() => setDrawer(false)}>
                <X />
              </IconButton>
            </div>
            <SidebarContent onNavigate={() => setDrawer(false)} />
          </aside>
        </div>
      )}

      <div className="min-w-0 flex-1 pb-28 lg:pb-0">
        <MobileTopbar onMenu={() => setDrawer(true)} />
        <IsiAdmin />
      </div>
      <BottomNav onMore={() => setDrawer(true)} />
    </div>
  )
}

/** Pembungkus isi halaman admin: topbar desktop + judul mobile + konten. */
export function AdminPage({
  title,
  crumb,
  actions,
  children,
}: {
  title: string
  crumb?: string
  actions?: ReactNode
  children: ReactNode
}) {
  return (
    <>
      <AdminTopbar title={title} crumb={crumb} />
      <div className="flex flex-col gap-6 px-4 pt-6 pb-12 md:px-8 lg:pt-0">
        <div className="flex flex-col gap-4 lg:hidden">
          <h1 className="text-h2 text-fg">{title}</h1>
        </div>
        {actions && <div className="flex flex-wrap items-center justify-end gap-3 lg:-mt-2">{actions}</div>}
        {children}
      </div>
    </>
  )
}
