import { useState } from 'react'
import { ArrowRight, CheckCircle2, MapPin, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { BUSINESS_INFO } from '@/data/clientData'
import { cn } from '@/lib/utils'

interface OnboardingScreenProps {
  onFinish: () => void
}

const SLIDES = [
  {
    badge: `Owner-Operated Since ${BUSINESS_INFO.founded}`,
    title: 'Crafting Your Dream Home',
    description:
      'From custom kitchens and spa bathrooms to flooring and tile, you work directly with James from the first measurement to the final walkthrough.',
    image: 'https://jamesyeagerdba.com/wp-content/uploads/2026/10/268-2.jpg',
    icon: Sparkles,
  },
  {
    badge: 'Outdoor Living & Hardscape',
    title: 'Designed for How You Live Outside',
    description:
      'Belgard paver patios, natural stone steps, retaining walls, and fireplace makeovers built to last for North Atlanta homes.',
    image: 'https://jamesyeagerdba.com/wp-content/uploads/2026/10/129.jpg',
    icon: MapPin,
  },
  {
    badge: 'Free On-Site Estimates',
    title: 'Clear Options Before Work Begins',
    description:
      'Serving Cumming, Alpharetta, Roswell, Johns Creek, and Milton. Request your free estimate in just a few taps.',
    image: 'https://jamesyeagerdba.com/wp-content/uploads/2026/10/269.jpg',
    icon: CheckCircle2,
  },
] as const

/** 3-step mobile-first onboarding walkthrough using authentic James Yeager DBA photography. */
export function OnboardingScreen({ onFinish }: OnboardingScreenProps) {
  const [index, setIndex] = useState(0)
  const slide = SLIDES[index]
  const Icon = slide.icon
  const isLast = index === SLIDES.length - 1

  const handleNext = () => {
    if (isLast) {
      onFinish()
    } else {
      setIndex((prev) => prev + 1)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-background text-foreground">
      {/* Top Skip */}
      <div className="flex items-center justify-between px-5 pt-4">
        <span className="font-serif text-sm font-bold text-foreground">
          {BUSINESS_INFO.shortName}
        </span>
        <button
          type="button"
          onClick={onFinish}
          className="text-xs font-semibold text-muted-foreground hover:text-foreground cursor-pointer"
        >
          Skip
        </button>
      </div>

      {/* Slide Content */}
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-between px-5 pb-8 pt-4">
        <div className="flex flex-1 flex-col justify-center space-y-5">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-border bg-muted shadow-md">
            <img
              src={slide.image}
              alt={slide.title}
              className="h-full w-full object-cover transition-all duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-secondary/70 via-transparent to-transparent" />
            <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-card/90 px-3 py-1 text-[11px] font-semibold text-foreground backdrop-blur-xs">
              <Icon className="h-3.5 w-3.5 text-primary" />
              {slide.badge}
            </span>
          </div>

          <div className="space-y-2 text-center">
            <h2 className="font-serif text-2xl font-bold tracking-tight text-foreground">
              {slide.title}
            </h2>
          </div>
        </div>

        {/* Dots & CTA */}
        <div className="space-y-5 pt-4">
          <div className="flex items-center justify-center gap-2">
            {SLIDES.map((s, idx) => (
              <button
                key={s.title}
                type="button"
                aria-label={`Go to slide ${idx + 1}`}
                onClick={() => setIndex(idx)}
                className={cn(
                  'h-2 rounded-full transition-all cursor-pointer',
                  idx === index ? 'w-6 bg-primary' : 'w-2 bg-border',
                )}
              />
            ))}
          </div>

          <Button
            variant="secondary"
            size="lg"
            className="w-full"
            onClick={handleNext}
          >
            <span>{isLast ? 'Get Started' : 'Next'}</span>
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
