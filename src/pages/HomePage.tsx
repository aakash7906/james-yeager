import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Bath,
  ChefHat,
  Grid2x2,
  Hammer,
  Images,
  Layers,
  MapPin,
  Phone,
  Star,
  Trees,
  UserCheck,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { BUSINESS_INFO, FEATURED_PROJECTS } from '@/data/clientData'

const QUICK_CATEGORIES = [
  { label: 'Kitchen', to: '/services/kitchen', icon: ChefHat },
  { label: 'Bath', to: '/services/bathrooms', icon: Bath },
  { label: 'Flooring', to: '/services/flooring-tile', icon: Layers },
  { label: 'Tile', to: '/services/flooring-tile', icon: Grid2x2 },
  { label: 'Outdoor Living', to: '/services/outdoor-living', icon: Trees },
  { label: 'Hardscape', to: '/services/masonry-fireplaces', icon: Hammer },
]

/** Mobile-first Home page inspired by the reference design and James Yeager DBA content. */
export function HomePage() {
  return (
    <div className="space-y-6">
      {/* Hero Banner Card */}
      <section className="relative overflow-hidden rounded-3xl bg-secondary text-secondary-foreground shadow-md">
        <img
          src="https://jamesyeagerdba.com/wp-content/uploads/2026/10/268-2.jpg"
          alt="Custom kitchen remodel by James Yeager DBA"
          className="absolute inset-0 h-full w-full object-cover opacity-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/75 via-foreground/30 to-transparent" />

        <div className="relative z-10 flex flex-col items-center px-5 py-10 text-center sm:px-10 sm:py-14">
         

       
          <p className="mt-2.5 max-w-md text-sm text-secondary-foreground/85 sm:text-base">
            Schedule Your Free Consultation
          </p>

          <div className="mt-6 h-24 flex w-full max-w-sm flex-col gap-2.5 sm:flex-row sm:justify-center">
            <Link
              to="/estimate"
              className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-sm transition hover:opacity-92"
            >
              <span>Book Free Estimate</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-secondary-foreground/30 bg-secondary/60 px-5 text-sm font-semibold text-secondary-foreground backdrop-blur-xs transition hover:bg-secondary/80"
            >
              <Phone className="h-4 w-4" />
              <span>Call Us</span>
            </a>
          </div>
        </div>
      </section>

      {/* Category Quick-Filter Chips */}
      <section aria-label="Service categories">
        <div className="-mx-4 flex items-center gap-2 overflow-x-auto px-4 pb-1 no-scrollbar sm:mx-0 sm:flex-wrap sm:px-0">
          {QUICK_CATEGORIES.map(({ label, to, icon: Icon }) => (
            <Link
              key={label}
              to={to}
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-border bg-card px-3.5 py-2 text-xs font-medium text-foreground shadow-2xs transition hover:border-primary/40 hover:bg-accent/50 sm:text-sm"
            >
              <Icon className="h-3.5 w-3.5 shrink-0 text-primary" />
              <span>{label}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Projects */}
      <section className="space-y-3.5">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-xl font-bold text-foreground sm:text-2xl">
            Featured Projects
          </h2>
          <Link
            to="/gallery"
            className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline sm:text-sm"
          >
            <span>View Gallery</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="-mx-4 flex gap-3.5 overflow-x-auto px-4 pb-2 no-scrollbar sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-4">
          {FEATURED_PROJECTS.map((project) => (
            <Link
              key={project.id}
              to={`/services/${project.serviceSlug}`}
              className="group w-[220px] shrink-0 sm:w-auto"
            >
              <Card className="h-full overflow-hidden transition duration-200 group-hover:-translate-y-0.5 group-hover:shadow-md">
                <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                  <Badge
                    variant="outline"
                    className="absolute left-2.5 top-2.5 bg-card/90 text-[11px] backdrop-blur-xs"
                  >
                    {project.badge}
                  </Badge>
                </div>
                <div className="p-3.5">
                  <h3 className="font-serif text-sm font-bold text-foreground line-clamp-1 sm:text-base">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-xs text-muted-foreground line-clamp-1">
                    {project.summary}
                  </p>
                  <div className="mt-2.5 flex items-center gap-1.5 text-xs">
                    <Star className="h-3.5 w-3.5 fill-primary text-primary" />
                    <span className="font-semibold text-foreground">{project.rating}</span>
                    <span className="text-muted-foreground">· {project.location}</span>
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* Outdoor Living Spotlight Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-secondary text-secondary-foreground shadow-sm">
        <img
          src="https://jamesyeagerdba.com/wp-content/uploads/2026/10/129.jpg"
          alt="Belgard paver patio and outdoor living space by James Yeager DBA"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/35 to-transparent" />
        <div className="relative z-10 flex flex-col items-start justify-end p-5 pt-24 sm:p-7 sm:pt-28">
     
          <h2 className="font-serif text-xl font-bold text-secondary-foreground sm:text-2xl">
            Designed for How You Live Outside
          </h2>
        
          <Link
            to="/services/outdoor-living"
            className="mt-3.5 inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground shadow-xs transition hover:opacity-92 sm:text-sm"
          >
            <span>Explore Outdoor Services</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>

      {/* How It Works - 3-Step Visual Cards */}
      <section className="space-y-3">
        <h2 className="font-serif text-xl font-bold text-foreground sm:text-2xl">
          How It Works
        </h2>
        <div className="grid gap-3 sm:grid-cols-3">
          <Card className="p-4">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-accent text-xs font-bold text-accent-foreground">
              1
            </span>
            <h3 className="mt-2.5 font-serif text-sm font-bold text-foreground">
              Free On-Site Walkthrough
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              James visits your home, takes measurements, and listens to your goals.
            </p>
          </Card>
          <Card className="p-4">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-accent text-xs font-bold text-accent-foreground">
              2
            </span>
            <h3 className="mt-2.5 font-serif text-sm font-bold text-foreground">
              Clear Written Estimate
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              You know exact materials, scope, and pricing before any work begins.
            </p>
          </Card>
          <Card className="p-4">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-accent text-xs font-bold text-accent-foreground">
              3
            </span>
            <h3 className="mt-2.5 font-serif text-sm font-bold text-foreground">
              Owner-Operated Build
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              The person who quotes your project is the person who gets it done right.
            </p>
          </Card>
        </div>
      </section>

      {/* Service Area Visual Card */}
      <section>
        <Card className="overflow-hidden p-4 sm:p-5">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div className="flex min-w-0 items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                <MapPin className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <h2 className="font-serif text-base font-bold text-foreground">
                  {BUSINESS_INFO.serviceAreaSummary}
                </h2>
                <div className="mt-2.5 flex flex-nowrap gap-1.5 overflow-x-auto pb-0.5 no-scrollbar sm:flex-wrap">
                  {BUSINESS_INFO.serviceAreas.map((city) => (
                    <Badge key={city} variant="outline" className="shrink-0 text-[11px]">
                      {city}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
            <Link
              to="/contact"
              className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-primary hover:underline sm:text-sm"
            >
              <span>Check Your Area</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </Card>
      </section>

      {/* Owner-Operated Trust & Quick Navigation Cards */}
      <section className="grid gap-3 sm:grid-cols-2">
        <Card className="p-4">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground">
              <UserCheck className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-serif text-sm font-bold text-foreground">
                Owner-Operated Since 1990
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                You deal directly with James from your free estimate through final walkthrough.
              </p>
              <Link
                to="/about"
                className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
              >
                About Us <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground">
              <Images className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-serif text-sm font-bold text-foreground">
                Project Portfolio
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                Browse real kitchens, baths, flooring, patios, and stone work across North Atlanta.
              </p>
              <Link
                to="/gallery"
                className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
              >
                Browse Photos <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </div>
        </Card>
      </section>

      {/* Affiliates Strip removed */}
    </div>
  )
}
