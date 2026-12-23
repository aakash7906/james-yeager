import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MapPin,
  Phone,
  Sparkles,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Dialog } from '@/components/ui/dialog'
import { BUSINESS_INFO, SERVICES } from '@/data/clientData'
import { cn } from '@/lib/utils'

/** Detailed service page with interactive scope option selector and photo lightbox. */
export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const navigate = useNavigate()
  const service = SERVICES.find((s) => s.slug === slug)

  const [selectedOptions, setSelectedOptions] = useState<string[]>([])
  const [lightboxImage, setLightboxImage] = useState<string | null>(null)

  if (!service) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-border bg-card p-10 text-center">
        <h1 className="font-serif text-2xl font-bold text-foreground">
          Service Not Found
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          The service you requested could not be found.
        </p>
        <Link to="/services" className="mt-5">
          <Button>Back to Services</Button>
        </Link>
      </div>
    )
  }

  const toggleOption = (label: string) => {
    setSelectedOptions((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
    )
  }

  const handleStartEstimate = () => {
    navigate('/estimate', {
      state: {
        preselectedService: service.title,
        preselectedOptions: selectedOptions,
      },
    })
  }

  return (
    <div className="space-y-6">
      {/* Back navigation */}
      <Link
        to="/services"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground transition hover:text-foreground sm:text-sm"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>All Services</span>
      </Link>

      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-secondary text-secondary-foreground shadow-sm">
        <img
          src={service.heroImage}
          alt={service.title}
          className="h-56 w-full object-cover opacity-55 sm:h-72"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/35 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
          <Badge variant="gold" className="mb-2">
            {service.tag}
          </Badge>
          <h1 className="font-serif text-2xl font-bold text-secondary-foreground sm:text-4xl">
            {service.headline}
          </h1>
          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-secondary-foreground/85 sm:text-sm">
            <MapPin className="h-3.5 w-3.5 text-primary" />
            <span>{service.serviceAreaNote}</span>
          </p>
        </div>
      </section>

      {/* Overview & What's Included */}
      <div className="grid gap-5 lg:grid-cols-3">
        <div className="space-y-5 lg:col-span-2">
          <Card className="p-5 space-y-3">
            <h2 className="font-serif text-xl font-bold text-foreground">
              How We Approach Your Project
            </h2>
            <p className="text-sm font-medium text-foreground">
              {service.summary}
            </p>
            <ul className="space-y-2 pt-1">
              {service.highlights.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground sm:text-sm"
                >
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </Card>

          {/* Interactive Scope Selector */}
          <Card className="p-5 space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2 className="font-serif text-xl font-bold text-foreground">
                  Customize Your Project Scope
                </h2>
                <p className="text-xs text-muted-foreground">
                  Select any options you want included in your free estimate.
                </p>
              </div>
              {selectedOptions.length > 0 && (
                <Badge variant="gold">
                  {selectedOptions.length} selected
                </Badge>
              )}
            </div>

            <div className="grid gap-2.5 sm:grid-cols-3">
              {service.options.map((opt) => {
                const isSelected = selectedOptions.includes(opt.label)
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => toggleOption(opt.label)}
                    className={cn(
                      'flex flex-col items-start rounded-xl border p-3.5 text-left transition cursor-pointer',
                      isSelected
                        ? 'border-primary bg-accent/70 ring-1 ring-primary'
                        : 'border-border bg-card hover:bg-muted/60'
                    )}
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-foreground">
                        {opt.label}
                      </span>
                      <CheckCircle2
                        className={cn(
                          'h-4 w-4 shrink-0',
                          isSelected ? 'text-primary' : 'text-border'
                        )}
                      />
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                      {opt.description}
                    </p>
                  </button>
                )
              })}
            </div>
          </Card>

          {/* Project Gallery */}
          <div className="space-y-3">
            <h2 className="font-serif text-xl font-bold text-foreground">
              Recent {service.shortTitle} Work
            </h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {service.gallery.map((imgUrl, idx) => (
                <button
                  key={imgUrl}
                  type="button"
                  onClick={() => setLightboxImage(imgUrl)}
                  className="group relative aspect-square overflow-hidden rounded-2xl border border-border bg-muted cursor-pointer"
                >
                  <img
                    src={imgUrl}
                    alt={`${service.title} example ${idx + 1}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Sticky Sidebar / CTA Card */}
        <div className="space-y-4">
          <Card className="p-5 space-y-4 lg:sticky lg:top-20">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
              <Sparkles className="h-3.5 w-3.5" />
              <span>What&apos;s Included</span>
            </div>
            <ul className="space-y-2.5">
              {service.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-foreground"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="border-t border-border pt-4 space-y-2.5">
              <Button
                variant="secondary"
                className="w-full"
                onClick={handleStartEstimate}
              >
                <span>Request Free Estimate</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-outline bg-card px-4 text-sm font-semibold text-foreground transition hover:bg-muted"
              >
                <Phone className="h-4 w-4 text-primary" />
                <span>Call {BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>
          </Card>
        </div>
      </div>

      {/* Lightbox Modal */}
      <Dialog
        open={Boolean(lightboxImage)}
        onClose={() => setLightboxImage(null)}
        className="max-w-2xl overflow-hidden p-1"
      >
        {lightboxImage && (
          <img
            src={lightboxImage}
            alt={service.title}
            className="max-h-[80vh] w-full rounded-xl object-contain"
          />
        )}
      </Dialog>
    </div>
  )
}
