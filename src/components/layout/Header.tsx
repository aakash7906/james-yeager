import { Link, NavLink } from 'react-router-dom'
import { User } from 'lucide-react'
import { BUSINESS_INFO } from '@/data/clientData'
import { cn } from '@/lib/utils'

const NAV_LINKS = [
  { to: '/services', label: 'Services' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/estimate', label: 'Estimate' },
  { to: '/about', label: 'About' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contact', label: 'Contact' },
]

/** Fixed top navigation header adapted for James Yeager DBA. */
export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 isolate transform-gpu border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:h-16 sm:px-6">
        <Link to="/" className="flex items-center gap-2" aria-label="James Yeager DBA Home">
          <div className="leading-none">
            <span className="block font-serif text-base font-bold tracking-tight text-foreground sm:text-lg">
              {BUSINESS_INFO.shortName}
            </span>
            <span className="block text-[10px] font-medium text-muted-foreground">
              {BUSINESS_INFO.tagline}
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-5 md:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                cn(
                  'text-sm font-medium transition-colors',
                  isActive
                    ? 'font-semibold text-foreground'
                    : 'text-muted-foreground hover:text-foreground',
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/profile"
            aria-label="User Profile"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-accent text-accent-foreground transition hover:opacity-90"
          >
            <User className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </header>
  )
}
