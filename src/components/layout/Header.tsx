import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Menu, MessageCircle, X } from 'lucide-react'
import { cn } from '../../lib/cn'
import { navItems } from '../../data/site'
import { ThemeToggle } from '../../lib/theme'
import { ButtonLink } from '../ui/Button'
import { Logo } from './Logo'

/** Header solid (krem): logo, menu dengan garis bawah aktif, saklar mode, tombol Hubungi. */
export function Header() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-subtle/95 backdrop-blur">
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
                  'flex flex-col items-center gap-1.5 px-3 py-2 text-body-sm whitespace-nowrap transition',
                  isActive ? 'font-semibold text-fg' : 'font-medium text-fg-secondary hover:text-fg',
                )
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  <span className={cn('h-0.5 w-full rounded-[1px]', isActive ? 'bg-accent' : 'bg-transparent')} />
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
            className="flex size-10 items-center justify-center rounded-full border border-line bg-glass text-fg xl:hidden"
          >
            {open ? <X className="size-[18px]" /> : <Menu className="size-[18px]" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-line bg-subtle xl:hidden" aria-label="Menu utama">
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
                    isActive ? 'bg-accent-soft font-semibold text-fg-brand' : 'text-fg hover:bg-muted',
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
