import { Link, NavLink } from 'react-router-dom'
import { Phone } from 'lucide-react'
import { BUSINESS_INFO } from '@/data/clientData'
import { cn } from '@/lib/utils'

const DESKTOP_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/about', label: 'About' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contact', label: 'Contact' },
]

/** Top navigation bar: compact brand + phone pill on mobile, full nav on desktop. */
export function TopHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5 group">
          <img
            src={BUSINESS_INFO.logoUrl}
            alt={BUSINESS_INFO.name}
            className="h-8 w-8 rounded-lg object-contain bg-card p-0.5 border border-border hidden sm:block"
          />
          <div className="leading-none">
            <span className="block font-serif text-base font-bold tracking-tight text-foreground sm:text-lg">
              {BUSINESS_INFO.shortName}
            </span>
            <span className="block text-[11px] font-medium text-muted-foreground">
              {BUSINESS_INFO.tagline}
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {DESKTOP_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                cn(
                  'rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-accent text-accent-foreground font-semibold'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={BUSINESS_INFO.phoneHref}
            className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1.5 text-xs font-semibold text-accent-foreground transition hover:opacity-90 sm:text-sm"
          >
            <Phone className="h-3.5 w-3.5 shrink-0" />
            <span>{BUSINESS_INFO.phoneDisplay}</span>
          </a>
          <Link
            to="/estimate"
            className="hidden rounded-full bg-secondary px-4 py-1.5 text-sm font-semibold text-secondary-foreground transition hover:opacity-90 md:inline-flex"
          >
            Free Estimate
          </Link>
        </div>
      </div>
    </header>
  )
}
