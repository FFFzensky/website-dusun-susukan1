import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { Moon, Sun } from 'lucide-react'
import { cn } from './cn'

type Theme = 'light' | 'dark'
const KEY = 'susukan1-theme'

const ThemeCtx = createContext<{ theme: Theme; setTheme: (t: Theme) => void }>({
  theme: 'light',
  setTheme: () => {},
})

function initialTheme(): Theme {
  try {
    const saved = localStorage.getItem(KEY)
    if (saved === 'light' || saved === 'dark') return saved
  } catch {
    /* storage blocked */
  }
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(initialTheme)
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem(KEY, theme)
    } catch {
      /* storage blocked */
    }
  }, [theme])
  return <ThemeCtx.Provider value={{ theme, setTheme }}>{children}</ThemeCtx.Provider>
}

export const useTheme = () => useContext(ThemeCtx)

/** Saklar mode terang/gelap di header dan topbar admin. */
export function ThemeToggle({ compact = false }: { compact?: boolean }) {
  const { theme, setTheme } = useTheme()
  // Versi ringkas (HP): satu tombol yang menukar mode, agar nama dusun di header tidak terpotong
  if (compact) {
    const gelap = theme === 'dark'
    return (
      <button
        type="button"
        onClick={() => setTheme(gelap ? 'light' : 'dark')}
        aria-label={gelap ? 'Ganti ke mode terang' : 'Ganti ke mode gelap'}
        className="flex size-11 shrink-0 items-center justify-center rounded-md border border-line bg-glass text-fg hover:bg-subtle [&_svg]:size-[18px]"
      >
        {gelap ? <Sun aria-hidden /> : <Moon aria-hidden />}
      </button>
    )
  }
  const knob = compact ? 'size-10 [&_svg]:size-4' : 'size-10 [&_svg]:size-[18px]'
  const item = (t: Theme, Icon: typeof Sun, label: string) => (
    <button
      type="button"
      onClick={() => setTheme(t)}
      aria-pressed={theme === t}
      aria-label={label}
      className={cn(
        'flex items-center justify-center rounded-[8px] transition',
        knob,
        theme === t ? 'bg-glass text-fg shadow-panel' : 'text-icon-secondary hover:text-fg',
      )}
    >
      <Icon aria-hidden />
    </button>
  )
  return (
    <div className="flex shrink-0 items-center gap-0.5 rounded-md border border-line bg-subtle p-0.5">
      {item('light', Sun, 'Mode terang')}
      {item('dark', Moon, 'Mode gelap')}
    </div>
  )
}
