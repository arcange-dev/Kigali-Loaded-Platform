'use client'

import { useState } from 'react'
import { useSiteLocale } from './LocaleProvider'

export default function ShareButton({ title }: { title: string }) {
  const [copied, setCopied] = useState(false)
  const { locale } = useSiteLocale()
  const labels = {
    en: { copied: 'Link copied', share: 'Share this page' },
    rw: { copied: 'Ihuza ryakoporowe', share: 'Sangiza iyi paji' },
    fr: { copied: 'Lien copié', share: 'Partager cette page' },
  }[locale]
  async function share() {
    const data = { title, url: window.location.href }
    if (navigator.share) await navigator.share(data)
    else {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    }
  }
  return <button type="button" onClick={share} className="rounded-full border border-slate-300 px-5 py-2.5 text-xs font-bold text-slate-700 transition hover:-translate-y-0.5 hover:border-blue-600 hover:text-blue-600">{copied ? labels.copied : labels.share}</button>
}
