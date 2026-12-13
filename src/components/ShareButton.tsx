'use client'

import { useState } from 'react'

export default function ShareButton({ title }: { title: string }) {
  const [copied, setCopied] = useState(false)
  async function share() {
    const data = { title, url: window.location.href }
    if (navigator.share) await navigator.share(data)
    else {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    }
  }
  return <button type="button" onClick={share} className="rounded-full border border-slate-300 px-5 py-2.5 text-xs font-bold text-slate-700 hover:border-blue-600 hover:text-blue-600">{copied ? 'Link copied' : 'Share this page'}</button>
}
