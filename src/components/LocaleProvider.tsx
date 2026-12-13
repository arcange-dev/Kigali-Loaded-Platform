'use client'

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

export type SiteLocale = 'en' | 'rw' | 'fr'

type LocaleContextValue = {
  locale: SiteLocale
  setLocale: (locale: SiteLocale) => void
}

const LocaleContext = createContext<LocaleContextValue | null>(null)
const STORAGE_KEY = 'kigali-loaded-locale'

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<SiteLocale>('en')

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved === 'en' || saved === 'rw' || saved === 'fr') setLocaleState(saved)
  }, [])

  const setLocale = (nextLocale: SiteLocale) => {
    setLocaleState(nextLocale)
    window.localStorage.setItem(STORAGE_KEY, nextLocale)
  }

  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  const value = useMemo(() => ({ locale, setLocale }), [locale])
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
}

export function useSiteLocale() {
  const context = useContext(LocaleContext)
  if (!context) throw new Error('useSiteLocale must be used within LocaleProvider')
  return context
}

export function LanguageSwitcher({ className = '' }: { className?: string }) {
  const { locale, setLocale } = useSiteLocale()
  return (
    <label className={`inline-flex items-center text-[10px] font-extrabold tracking-[.14em] uppercase ${className}`}>
      <span className="sr-only">Language</span>
      <select
        aria-label="Language"
        className="rounded-full border border-current/20 bg-transparent px-3 py-2 outline-none transition hover:border-current/50 focus:ring-2 focus:ring-blue-500"
        value={locale}
        onChange={(event) => setLocale(event.target.value as SiteLocale)}
      >
        <option value="en">EN</option>
        <option value="rw">RW</option>
        <option value="fr">FR</option>
      </select>
    </label>
  )
}

export function LocalizedText({ en, rw, fr }: { en: string; rw: string; fr: string }) {
  const { locale } = useSiteLocale()
  return <>{locale === 'rw' ? rw : locale === 'fr' ? fr : en}</>
}
