'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { usePathname } from 'next/navigation'

export type SiteTheme = 'light' | 'dark'

type ThemeContextValue = {
  theme: SiteTheme
  setTheme: (theme: SiteTheme) => void
  toggleTheme: () => void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)
const THEME_STORAGE_KEY = 'kigali-loaded-theme'

export function SiteChromeProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const [theme, setThemeState] = useState<SiteTheme>('dark')
  const [scrollProgress, setScrollProgress] = useState(0)

  const setTheme = useCallback((nextTheme: SiteTheme) => {
    setThemeState(nextTheme)
    document.documentElement.dataset.theme = nextTheme
    window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme)
  }, [])

  useEffect(() => {
    const appliedTheme = document.documentElement.dataset.theme
    if (appliedTheme === 'light' || appliedTheme === 'dark') {
      setThemeState(appliedTheme)
      return
    }

    const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY)
    const nextTheme =
      savedTheme === 'light' || savedTheme === 'dark'
        ? savedTheme
        : window.matchMedia('(prefers-color-scheme: dark)').matches
          ? 'dark'
          : 'light'
    setTheme(nextTheme)
  }, [setTheme])

  useEffect(() => {
    if (!window.location.hash) window.scrollTo(0, 0)
  }, [pathname])

  useEffect(() => {
    const updateProgress = () => {
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight
      setScrollProgress(scrollableHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollableHeight)) : 0)
    }

    updateProgress()
    window.addEventListener('scroll', updateProgress, { passive: true })
    window.addEventListener('resize', updateProgress)
    return () => {
      window.removeEventListener('scroll', updateProgress)
      window.removeEventListener('resize', updateProgress)
    }
  }, [pathname])

  const value = useMemo(
    () => ({
      theme,
      setTheme,
      toggleTheme: () => setTheme(theme === 'dark' ? 'light' : 'dark'),
    }),
    [setTheme, theme],
  )

  return (
    <ThemeContext.Provider value={value}>
      <div
        aria-hidden="true"
        className="reading-progress"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />
      {children}
      {pathname !== '/' && <ThemeToggle floating />}
    </ThemeContext.Provider>
  )
}

export function useSiteTheme() {
  const context = useContext(ThemeContext)
  if (!context) throw new Error('useSiteTheme must be used within SiteChromeProvider')
  return context
}

export function ThemeToggle({ floating = false }: { floating?: boolean }) {
  const { theme, toggleTheme } = useSiteTheme()
  const nextTheme = theme === 'dark' ? 'light' : 'dark'

  return (
    <button
      type="button"
      className={floating ? 'global-theme-toggle' : 'icon-btn'}
      onClick={toggleTheme}
      aria-label={`Switch to ${nextTheme} mode`}
      title={`Switch to ${nextTheme} mode`}
    >
      {theme === 'dark' ? (
        <svg aria-hidden="true" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      ) : (
        <svg aria-hidden="true" viewBox="0 0 24 24">
          <path d="M20 15.5A8.5 8.5 0 0 1 8.5 4 8.5 8.5 0 1 0 20 15.5Z" />
        </svg>
      )}
    </button>
  )
}
