import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Search, Wrench } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { SERVICES } from '@/data/clientData'
import { cn } from '@/lib/utils'
import type { ServiceCategory } from '@/types'

const FILTER_CATEGORIES: ServiceCategory[] = [
  'All',
  'Kitchen',
  'Bath',
  'Flooring & Tile',
  'Outdoor',
  'Stone & Masonry',
]

/** Services catalog page with live search and category filter chips (Screen 2). */
export function ServicesPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('All')

  const filteredServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return SERVICES.filter((service) => {
      const matchesCategory =
        activeCategory === 'All' || service.category === activeCategory
      const matchesQuery =
        !q ||
        service.title.toLowerCase().includes(q) ||
        service.summary.toLowerCase().includes(q) ||
        service.tag.toLowerCase().includes(q) ||
        service.highlights.some((h) => h.toLowerCase().includes(q))
      return matchesCategory && matchesQuery
    })
  }, [searchQuery, activeCategory])

  return (
    <div className="space-y-5">
      {/* Page Header */}
      <header className="space-y-1">
        <h1 className="font-serif text-3xl font-bold tracking-tight text-foreground">
          Our Services
        </h1>
      </header>

      {/* Search Bar */}
      <div className="relative">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search kitchens, tile, pavers, fireplaces..."
          aria-label="Search services"
          className="pl-10"
        />
      </div>

      {/* Category Filter Chips */}
      <div
        className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 no-scrollbar sm:mx-0 sm:flex-wrap sm:px-0"
        role="tablist"
        aria-label="Filter services by category"
      >
        {FILTER_CATEGORIES.map((category) => {
          const isActive = activeCategory === category
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(category)}
              className={cn(
                'shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer sm:text-sm',
                isActive
                  ? 'bg-secondary text-secondary-foreground shadow-2xs'
                  : 'border border-border bg-card text-foreground hover:bg-muted'
              )}
            >
              {category}
            </button>
          )
        })}
      </div>

      {/* Service Image Cards */}
      {filteredServices.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2">
          {filteredServices.map((service) => (
            <Link
              key={service.slug}
              to={`/services/${service.slug}`}
              className="group relative block overflow-hidden rounded-2xl border border-border bg-secondary shadow-sm"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <img
                  src={service.heroImage}
                  alt={service.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/25 to-transparent" />



                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
                  <div>
                    <h2 className="font-serif text-xl font-bold text-secondary-foreground">
                      {service.title}
                    </h2>
                    <p className="mt-1 text-xs text-secondary-foreground/80 line-clamp-1">
                      {service.summary}
                    </p>
                  </div>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform group-hover:translate-x-0.5">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-border bg-card px-6 py-12 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-accent-foreground">
            <Wrench className="h-5 w-5" />
          </div>
          <h2 className="mt-3 font-serif text-lg font-bold text-foreground">
            No matching services found
          </h2>
          <p className="mt-1 max-w-xs text-xs text-muted-foreground">
            Try clearing your search or selecting a different category filter.
          </p>
          <Button
            variant="outline"
            size="sm"
            className="mt-4"
            onClick={() => {
              setSearchQuery('')
              setActiveCategory('All')
            }}
          >
            Reset Filters
          </Button>
        </div>
      )}
    </div>
  )
}
