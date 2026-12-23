import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ChevronRight,
  HelpCircle,
  Home,
  Info,
  LogOut,
  Mail,
  MapPin,
  Pencil,
  Phone,
  User,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Dialog } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { BUSINESS_INFO } from '@/data/clientData'

interface ClientProfile {
  name: string
  email: string
  projectFocus: string
  city: string
}

const MENU_ROWS = [
  {
    to: '/about',
    title: `About ${BUSINESS_INFO.name}`,
    subtitle: `Owner-operated since ${BUSINESS_INFO.founded} · Cumming, GA`,
    icon: Info,
  },
  {
    to: '/faq',
    title: 'Frequently Asked Questions',
    subtitle: 'Estimates, timelines & commercial flooring',
    icon: HelpCircle,
  },
  {
    to: '/contact',
    title: 'Contact & Service Area',
    subtitle: `${BUSINESS_INFO.phoneDisplay} · Mon – Fri, 8:00 AM – 5:00 PM`,
    icon: Mail,
  },
]

/** Homeowner profile & quick-access hub inspired by the mobile app reference. */
export function ProfilePage() {
  const navigate = useNavigate()
  const [profile, setProfile] = useState<ClientProfile>({
    name: 'Eleanor Vance',
    email: 'eleanor.vance@example.com',
    projectFocus: 'Kitchen & Outdoor Living',
    city: 'Cumming, GA',
  })
  const [editOpen, setEditOpen] = useState(false)
  const [draft, setDraft] = useState<ClientProfile>(profile)

  const handleOpenEdit = () => {
    setDraft(profile)
    setEditOpen(true)
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    setProfile({
      name: draft.name.trim() || profile.name,
      email: draft.email.trim() || profile.email,
      projectFocus: draft.projectFocus.trim() || profile.projectFocus,
      city: draft.city.trim() || profile.city,
    })
    setEditOpen(false)
  }

  return (
    <div className="mx-auto max-w-lg space-y-4">
      {/* User Profile Card */}
      <Card className="overflow-hidden">
        <div className="flex items-center justify-between gap-3 p-5">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-primary/35 bg-accent text-accent-foreground">
              <User className="h-6 w-6" />
            </div>
            <div className="min-w-0">
              <h1 className="font-serif text-lg font-bold text-foreground truncate">
                {profile.name}
              </h1>
              <p className="text-xs text-muted-foreground truncate">
                {profile.email}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleOpenEdit}
            aria-label="Edit profile"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-muted/60 text-foreground transition hover:bg-muted cursor-pointer"
          >
            <Pencil className="h-4 w-4" />
          </button>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-border px-5 py-3 text-xs">
          <div className="flex items-center gap-1.5 text-muted-foreground truncate">
            <Home className="h-3.5 w-3.5 shrink-0 text-primary" />
            <span className="truncate">{profile.projectFocus}</span>
          </div>
          <div className="flex items-center gap-1.5 font-medium text-foreground shrink-0">
            <MapPin className="h-3.5 w-3.5 text-primary" />
            <span>{profile.city}</span>
          </div>
        </div>
      </Card>

      {/* Navigation & Resources Card */}
      <Card className="divide-y divide-border overflow-hidden">
        {MENU_ROWS.map(({ to, title, subtitle, icon: Icon }) => (
          <Link
            key={to}
            to={to}
            className="flex items-center justify-between gap-3 px-4 py-3.5 transition hover:bg-muted/50"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-muted text-foreground">
                <Icon className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <span className="block text-sm font-semibold text-foreground truncate">
                  {title}
                </span>
                <p className="mt-0.5 text-xs text-muted-foreground truncate">
                  {subtitle}
                </p>
              </div>
            </div>
            <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
          </Link>
        ))}
      </Card>

      {/* Business Quick-Call Card */}
      <Card className="flex items-center justify-between gap-3 p-4">
        <div className="min-w-0">
          <p className="font-serif text-sm font-bold text-foreground truncate">
            {BUSINESS_INFO.name}
          </p>
          <p className="mt-0.5 text-xs text-muted-foreground truncate">
            {BUSINESS_INFO.location}
          </p>
        </div>
        <a
          href={BUSINESS_INFO.phoneHref}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-secondary px-4 py-2 text-xs font-semibold text-secondary-foreground transition hover:opacity-90"
        >
          <Phone className="h-3.5 w-3.5" />
          <span>Call James</span>
        </a>
      </Card>

      {/* Logout Button */}
      <Button
        type="button"
        variant="outline"
        className="w-full border-border bg-card text-destructive hover:bg-destructive/10"
        onClick={() => navigate('/')}
      >
        <LogOut className="h-4 w-4" />
        <span>Log Out</span>
      </Button>

      {/* Edit Profile Dialog */}
      <Dialog
        open={editOpen}
        onClose={() => setEditOpen(false)}
        title="Edit Profile"
        description="Update your contact preferences for estimate requests."
      >
        <form onSubmit={handleSave} className="space-y-3.5">
          <div className="space-y-1">
            <label htmlFor="prof-name" className="text-xs font-semibold text-foreground">
              Full Name
            </label>
            <Input
              id="prof-name"
              value={draft.name}
              onChange={(e) => setDraft({ ...draft, name: e.target.value })}
            />
          </div>
          <div className="space-y-1">
            <label htmlFor="prof-email" className="text-xs font-semibold text-foreground">
              Email Address
            </label>
            <Input
              id="prof-email"
              type="email"
              value={draft.email}
              onChange={(e) => setDraft({ ...draft, email: e.target.value })}
            />
          </div>
          <div className="space-y-1">
            <label htmlFor="prof-focus" className="text-xs font-semibold text-foreground">
              Project Interest
            </label>
            <Input
              id="prof-focus"
              value={draft.projectFocus}
              onChange={(e) => setDraft({ ...draft, projectFocus: e.target.value })}
            />
          </div>
          <div className="space-y-1">
            <label htmlFor="prof-city" className="text-xs font-semibold text-foreground">
              City / Neighborhood
            </label>
            <Input
              id="prof-city"
              value={draft.city}
              onChange={(e) => setDraft({ ...draft, city: e.target.value })}
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" size="sm" onClick={() => setEditOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="secondary" size="sm">
              Save Changes
            </Button>
          </div>
        </form>
      </Dialog>
    </div>
  )
}
