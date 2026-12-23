import { useEffect, useState } from 'react'
import { BUSINESS_INFO } from '@/data/clientData'
import { cn } from '@/lib/utils'

interface SplashScreenProps {
  onComplete: () => void
}

/** Branded mobile-first splash screen featuring James Yeager DBA's logo and hero photo. */
export function SplashScreen({ onComplete }: SplashScreenProps) {
  const [fading, setFading] = useState(false)

  useEffect(() => {
    const fadeTimer = window.setTimeout(() => setFading(true), 1300)
    const doneTimer = window.setTimeout(() => onComplete(), 1650)
    return () => {
      window.clearTimeout(fadeTimer)
      window.clearTimeout(doneTimer)
    }
  }, [onComplete])

  return (
    <div
      className={cn(
        'fixed inset-0 z-50 flex flex-col items-center justify-center bg-secondary text-secondary-foreground transition-opacity duration-350',
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100',
      )}
    >
      <img
        src="https://jamesyeagerdba.com/wp-content/uploads/2026/10/268-2.jpg"
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-20"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/80 via-secondary/90 to-secondary" />

      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-secondary-foreground/15 bg-card p-2.5 shadow-xl">
          <img
            src={BUSINESS_INFO.logoUrl}
            alt={BUSINESS_INFO.name}
            className="h-full w-full object-contain"
          />
        </div>

        <h1 className="mt-5 font-serif text-2xl font-bold tracking-tight text-secondary-foreground">
          {BUSINESS_INFO.name}
        </h1>
        <p className="mt-1 text-xs font-medium uppercase tracking-widest text-primary">
          {BUSINESS_INFO.tagline} · Since {BUSINESS_INFO.founded}
        </p>

        <div className="mt-8 h-1 w-28 overflow-hidden rounded-full bg-secondary-foreground/15">
          <div className="h-full w-1/2 animate-pulse rounded-full bg-primary" />
        </div>
      </div>
    </div>
  )
}
