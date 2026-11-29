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
  const knob = compact ? 'size-[28px] [&_svg]:size-[14px]' : 'size-8 [&_svg]:size-4'
  const item = (t: Theme, Icon: typeof Sun, label: string) => (
    <button
      type="button"
      onClick={() => setTheme(t)}
      aria-pressed={theme === t}
      aria-label={label}
      className={cn(
        'flex items-center justify-center rounded-full transition',
        knob,
        theme === t ? 'bg-accent text-fg-on-accent' : 'text-icon-secondary hover:text-fg',
      )}
    >
      <Icon aria-hidden />
    </button>
  )
  return (
    <div className="flex shrink-0 items-center gap-1 rounded-full border border-line bg-muted p-1">
      {item('light', Sun, 'Mode terang')}
      {item('dark', Moon, 'Mode gelap')}
    </div>
  )
}
