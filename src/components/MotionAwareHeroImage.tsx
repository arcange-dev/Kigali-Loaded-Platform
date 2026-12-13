'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'

export default function MotionAwareHeroImage({
  alt,
  className,
}: {
  alt: string
  className?: string
}) {
  const [reduceMotion, setReduceMotion] = useState(true)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduceMotion(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  return (
    <Image
      src={reduceMotion ? '/assets/kigali-convention-hero.png' : '/assets/kigali-convention-hero.gif'}
      alt={alt}
      fill
      priority
      unoptimized={!reduceMotion}
      sizes="100vw"
      className={className}
    />
  )
}
