import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, MapPin } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Dialog } from '@/components/ui/dialog'
import { Tabs } from '@/components/ui/tabs'
import { GALLERY_ITEMS } from '@/data/clientData'
import type { ServiceCategory } from '@/types'

const GALLERY_FILTERS: { value: ServiceCategory; label: string }[] = [
  { value: 'All', label: 'All' },
  { value: 'Kitchen', label: 'Kitchen' },
  { value: 'Bath', label: 'Bath' },
  { value: 'Flooring & Tile', label: 'Flooring & Tile' },
  { value: 'Outdoor', label: 'Outdoor' },
  { value: 'Stone & Masonry', label: 'Stone & Masonry' },
]

/** Interactive project portfolio gallery with category filter and lightbox modal. */
export function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState<ServiceCategory>('All')
  const [selectedItem, setSelectedItem] = useState<(typeof GALLERY_ITEMS)[number] | null>(
    null
  )

  const items = useMemo(() => {
    if (activeFilter === 'All') return GALLERY_ITEMS
    return GALLERY_ITEMS.filter((item) => item.category === activeFilter)
  }, [activeFilter])

  return (
    <div className="space-y-5">
      <header className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div className="space-y-1">
          <h1 className="font-serif text-3xl font-bold tracking-tight text-foreground">
            Project Gallery
          </h1>
        </div>
        <Link to="/estimate">
          <Button size="sm">
            <span>Book Free Estimate</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        </Link>
      </header>

      {/* Filter Tabs */}
      <Tabs
        options={GALLERY_FILTERS}
        value={activeFilter}
        onChange={setActiveFilter}
        className="flex w-full flex-nowrap overflow-x-auto no-scrollbar"
      />

      {/* Photo Grid */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelectedItem(item)}
            className="group relative aspect-square overflow-hidden rounded-2xl border border-border bg-muted text-left cursor-pointer"
          >
            <img
              src={item.image}
              alt={item.title}
              loading="lazy"
              className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/75 via-transparent to-transparent opacity-90" />
            <div className="absolute inset-x-0 bottom-0 p-3">
              <Badge variant="outline" className="mb-1 bg-card/90 text-[10px]">
                {item.category}
              </Badge>
              <p className="text-xs font-semibold text-secondary-foreground line-clamp-1 sm:text-sm">
                {item.title}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox Dialog */}
      <Dialog
        open={Boolean(selectedItem)}
        onClose={() => setSelectedItem(null)}
        className="max-w-2xl overflow-hidden p-0"
      >
        {selectedItem && (
          <div>
            <img
              src={selectedItem.image}
              alt={selectedItem.title}
              className="max-h-[65vh] w-full object-cover"
            />
            <div className="flex items-center justify-between gap-4 p-4">
              <div>
                <h2 className="font-serif text-lg font-bold text-foreground">
                  {selectedItem.title}
                </h2>
                <p className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground">
                  <MapPin className="h-3.5 w-3.5 text-primary" />
                  <span>{selectedItem.location}</span>
                </p>
              </div>
              <Link to="/estimate" onClick={() => setSelectedItem(null)}>
                <Button size="sm">Request Similar</Button>
              </Link>
            </div>
          </div>
        )}
      </Dialog>
    </div>
  )
}
