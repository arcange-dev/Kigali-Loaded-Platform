'use client'

import { useRouter } from 'next/navigation'
import { LocalizedText } from '@/components/LocaleProvider'

export default function BackButton({ fallbackHref }: { fallbackHref: string }) {
  const router = useRouter()

  const goBack = () => {
    const referrerIsLocal = document.referrer.startsWith(window.location.origin)
    if (referrerIsLocal && window.history.length > 1) {
      router.back()
      return
    }
    router.push(fallbackHref)
  }

  return (
    <button
      type="button"
      onClick={goBack}
      className="inline-flex items-center gap-2 rounded-full border border-white/20 px-3 py-2 text-[10px] font-extrabold tracking-[.08em] text-white uppercase transition hover:border-[#FFC400] hover:text-[#FFC400]"
    >
      <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="m15 18-6-6 6-6" />
      </svg>
      <LocalizedText en="Back" rw="Subira inyuma" fr="Retour" />
    </button>
  )
}
