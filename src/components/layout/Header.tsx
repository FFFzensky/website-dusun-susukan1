import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Menu, MessageCircle, X } from 'lucide-react'
import { cn } from '../../lib/cn'
import { navItems } from '../../data/site'
import { ThemeToggle } from '../../lib/theme'
import { ButtonLink } from '../ui/Button'
import { Logo } from './Logo'

/** Header solid: logo, menu (halaman aktif ditandai tebal + garis kuning padi), saklar mode, tombol Hubungi. */
export function Header() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-page">
      <div className="container-page flex items-center justify-between gap-4 py-3 lg:py-4">
        <Logo />

        <nav className="hidden items-center gap-2 xl:flex" aria-label="Menu utama">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                cn(
                  'flex min-h-11 flex-col items-center justify-center gap-1 rounded-md px-3 pt-2 text-body-sm whitespace-nowrap transition',
                  isActive ? 'font-bold text-fg' : 'font-medium text-fg-secondary hover:bg-subtle hover:text-fg',
                )
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  <span className={cn('h-1 w-full rounded-[2px]', isActive ? 'bg-sun' : 'bg-transparent')} aria-hidden />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2 lg:gap-3">
          <span className="hidden sm:block xl:block">
            <ThemeToggle />
          </span>
          <span className="sm:hidden">
            <ThemeToggle compact />
          </span>
          <span className="hidden xl:contents">
            <ButtonLink to="/kontak" size="sm" icon={<MessageCircle />}>
              Hubungi
            </ButtonLink>
          </span>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? 'Tutup menu' : 'Buka menu'}
            className="flex size-11 items-center justify-center rounded-md border border-line bg-glass text-fg hover:bg-subtle xl:hidden"
          >
            {open ? <X className="size-[18px]" /> : <Menu className="size-[18px]" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-line bg-page xl:hidden" aria-label="Menu utama">
          <div className="container-page flex flex-col gap-1 py-3">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={close}
                className={({ isActive }) =>
                  cn(
                    'rounded-md px-4 py-3 text-body transition',
                    isActive ? 'bg-accent-soft font-bold text-fg-brand' : 'text-fg hover:bg-subtle',
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
            <ButtonLink to="/kontak" size="sm" icon={<MessageCircle />} className="mt-2 self-start" onClick={close}>
              Hubungi
            </ButtonLink>
          </div>
        </nav>
      )}
    </header>
  )
}
