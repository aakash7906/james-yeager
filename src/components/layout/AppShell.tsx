import { useEffect } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { TopHeader } from './TopHeader'
import { BottomNav } from './BottomNav'
import { BUSINESS_INFO } from '@/data/clientData'

/** Main application shell with responsive header, content area, footer, and mobile bottom nav. */
export function AppShell() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <TopHeader />

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 pb-24 pt-4 sm:px-6 sm:pt-6 md:pb-12">
        <Outlet />
      </main>

      <footer className="hidden border-t border-border bg-card py-8 md:block">
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-serif text-base font-semibold text-foreground">
              {BUSINESS_INFO.name}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Owner-operated since {BUSINESS_INFO.founded} · {BUSINESS_INFO.location}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-muted-foreground">
            <Link to="/services" className="hover:text-foreground transition-colors">
              Services
            </Link>
            <Link to="/gallery" className="hover:text-foreground transition-colors">
              Gallery
            </Link>
            <Link to="/about" className="hover:text-foreground transition-colors">
              About Us
            </Link>
            <Link to="/faq" className="hover:text-foreground transition-colors">
              FAQ
            </Link>
            <Link to="/estimate" className="hover:text-foreground transition-colors">
              Request Estimate
            </Link>
            <Link to="/contact" className="hover:text-foreground transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </footer>

      <BottomNav />
    </div>
  )
}
