import { Link } from 'react-router-dom'
import { ArrowRight, Building2, CheckCircle2, MapPin, Phone, ShieldCheck, UserCheck } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { BUSINESS_INFO } from '@/data/clientData'

/** About Us page highlighting owner-operated service since 1990. */
export function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <header className="space-y-1.5">
        <Badge variant="gold">Owner-Operated Since {BUSINESS_INFO.founded}</Badge>
        <h1 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          About {BUSINESS_INFO.name}
        </h1>
        <p className="text-sm text-muted-foreground sm:text-base">
          Independent remodeling, flooring, and outdoor living contractor serving Cumming &amp; North Atlanta.
        </p>
      </header>

      <Card className="overflow-hidden">
        <div className="grid sm:grid-cols-5">
          <div className="sm:col-span-2 bg-muted">
            <img
              src="https://jamesyeagerdba.com/wp-content/uploads/2026/10/129.jpg"
              alt="Custom outdoor paver patio by James Yeager DBA"
              className="h-52 w-full object-cover sm:h-full"
            />
          </div>
          <div className="p-5 sm:col-span-3 sm:p-6 space-y-3">
            <h2 className="font-serif text-xl font-bold text-foreground">
              One Point of Contact From Start to Finish
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              When you call James Yeager DBA, you talk directly with the person who will measure your space, quote your project, and oversee every detail of the work. You are never passed between salespeople and unfamiliar crews.
            </p>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {BUSINESS_INFO.guarantee}
            </p>
          </div>
        </div>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2">
        <Card className="p-5 space-y-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-accent-foreground">
            <UserCheck className="h-5 w-5" />
          </div>
          <h3 className="font-serif text-lg font-bold text-foreground">
            Residential Craftsmanship
          </h3>
          <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
            From single-room updates and custom kitchen cabinetry to bathroom overhauls, fireplace makeovers, and Belgard paver patios—built for how you actually live.
          </p>
        </Card>

        <Card className="p-5 space-y-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-accent-foreground">
            <Building2 className="h-5 w-5" />
          </div>
          <h3 className="font-serif text-lg font-bold text-foreground">
            Commercial Flooring
          </h3>
          <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
            Business owners rely on us for offices, retail spaces, and industrial areas that need durable LVP and commercial carpet without long disruptions.
          </p>
        </Card>
      </div>

      <Card className="p-5 space-y-3">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-5 w-5 text-primary" />
          <h2 className="font-serif text-lg font-bold text-foreground">
            Why Homeowners Choose Us
          </h2>
        </div>
        <ul className="grid gap-2.5 sm:grid-cols-2 text-sm text-foreground">
          <li className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
            <span>Free, clear written estimates</span>
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
            <span>35+ years of North Atlanta experience</span>
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
            <span>Restoration quotes available</span>
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
            <span>BBB, Home Depot &amp; Angie&apos;s List affiliate</span>
          </li>
        </ul>

        <div className="pt-2 flex items-center gap-2 text-xs text-muted-foreground">
          <MapPin className="h-4 w-4 text-primary shrink-0" />
          <span>{BUSINESS_INFO.serviceAreaSummary}</span>
        </div>
      </Card>

      <div className="flex flex-col gap-2.5 sm:flex-row">
        <Link to="/estimate" className="flex-1">
          <Button variant="secondary" size="lg" className="w-full">
            <span>Schedule Free Consultation</span>
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
        <a href={BUSINESS_INFO.phoneHref} className="sm:w-auto">
          <Button variant="outline" size="lg" className="w-full">
            <Phone className="h-4 w-4 text-primary" />
            <span>{BUSINESS_INFO.phoneDisplay}</span>
          </Button>
        </a>
      </div>
    </div>
  )
}
