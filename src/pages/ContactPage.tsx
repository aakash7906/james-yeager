import { useState } from 'react'
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  ShieldCheck,
  Star,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Dialog } from '@/components/ui/dialog'
import { Input, Textarea } from '@/components/ui/input'
import { BUSINESS_INFO } from '@/data/clientData'

/** Contact & Service Area page matching Screen 4 with interactive Reviews modal & message form. */
export function ContactPage() {
  const [reviewsOpen, setReviewsOpen] = useState(false)
  const [msgSent, setMsgSent] = useState(false)
  const [msgForm, setMsgForm] = useState({ name: '', phone: '', message: '' })
  const [msgError, setMsgError] = useState('')

  const handleQuickMessage = (e: React.FormEvent) => {
    e.preventDefault()
    if (!msgForm.name.trim() || !msgForm.phone.trim() || !msgForm.message.trim()) {
      setMsgError('Please fill out your name, phone number, and message.')
      return
    }
    setMsgError('')
    setMsgSent(true)
  }

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      {/* Header */}
      <header className="space-y-1">
        <h1 className="font-serif text-3xl font-bold tracking-tight text-foreground">
          Get in Touch
        </h1>
        <p className="text-sm text-muted-foreground">{BUSINESS_INFO.name}</p>
      </header>

      {/* 2x2 Quick Action Grid */}
      <section className="grid grid-cols-2 gap-3">
        <a href={BUSINESS_INFO.phoneHref}>
          <Card className="flex h-full flex-col items-center justify-center p-4 text-center transition hover:border-primary/40 hover:shadow-md">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-accent text-accent-foreground">
              <Phone className="h-5 w-5" />
            </div>
            <span className="mt-2.5 text-sm font-bold text-foreground">Call Now</span>
            <span className="mt-0.5 text-xs text-muted-foreground">
              {BUSINESS_INFO.phoneDisplay}
            </span>
          </Card>
        </a>

        <a href={BUSINESS_INFO.smsHref}>
          <Card className="flex h-full flex-col items-center justify-center p-4 text-center transition hover:border-primary/40 hover:shadow-md">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-accent text-accent-foreground">
              <MessageSquare className="h-5 w-5" />
            </div>
            <span className="mt-2.5 text-sm font-bold text-foreground">Text Message</span>
            <span className="mt-0.5 text-xs text-muted-foreground">Fast Response</span>
          </Card>
        </a>

        <a href={BUSINESS_INFO.emailHref}>
          <Card className="flex h-full flex-col items-center justify-center p-4 text-center transition hover:border-primary/40 hover:shadow-md">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-accent text-accent-foreground">
              <Mail className="h-5 w-5" />
            </div>
            <span className="mt-2.5 text-sm font-bold text-foreground">Email Us</span>
            <span className="mt-0.5 text-[11px] text-muted-foreground break-all">
              {BUSINESS_INFO.email}
            </span>
          </Card>
        </a>

        <button
          type="button"
          onClick={() => setReviewsOpen(true)}
          className="text-left cursor-pointer"
        >
          <Card className="flex h-full flex-col items-center justify-center p-4 text-center transition hover:border-primary/40 hover:shadow-md">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-accent text-accent-foreground">
              <Star className="h-5 w-5 fill-primary text-primary" />
            </div>
            <span className="mt-2.5 text-sm font-bold text-foreground">
              Reviews &amp; Affiliates
            </span>
            <span className="mt-0.5 flex items-center gap-1 text-xs font-semibold text-primary">
              <span>4.9</span>
              <span aria-hidden="true">★★★★★</span>
            </span>
          </Card>
        </button>
      </section>

      {/* Service Area Card */}
      <Card className="p-5 space-y-3.5">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-lg font-bold text-foreground">
            Service Area
          </h2>
          <a
            href={BUSINESS_INFO.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
          >
            <span>Open Map</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>

        <div className="relative overflow-hidden rounded-xl border border-border bg-muted p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-sm">
              <MapPin className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">
                {BUSINESS_INFO.location}
              </p>
              <p className="text-xs text-muted-foreground">
                {BUSINESS_INFO.serviceAreaSummary}
              </p>
            </div>
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {BUSINESS_INFO.serviceAreas.map((city) => (
              <Badge key={city} variant="outline" className="bg-card text-[11px]">
                {city}
              </Badge>
            ))}
          </div>
        </div>
      </Card>

      {/* Business Hours Card */}
      <Card className="p-5 space-y-3">
        <div className="flex items-center gap-2">
          <Clock className="h-4 w-4 text-primary" />
          <h2 className="font-serif text-lg font-bold text-foreground">Hours</h2>
        </div>
        <dl className="space-y-2 text-sm">
          {BUSINESS_INFO.hours.map((row) => (
            <div key={row.days} className="flex items-center justify-between">
              <dt className="font-medium text-foreground">{row.days}</dt>
              <dd className="text-muted-foreground">{row.time}</dd>
            </div>
          ))}
        </dl>
      </Card>

      {/* Direct Message Form */}
      <Card className="p-5 space-y-4">
        <div>
          <h2 className="font-serif text-lg font-bold text-foreground">
            Send a Quick Message
          </h2>
          <p className="text-xs text-muted-foreground">
            Not sure if your neighborhood is in our area? Ask us directly.
          </p>
        </div>

        {msgSent ? (
          <div className="rounded-xl border border-border bg-accent/50 p-4 text-center space-y-2">
            <CheckCircle2 className="mx-auto h-7 w-7 text-success" />
            <p className="text-sm font-semibold text-foreground">
              Message sent to {BUSINESS_INFO.name}
            </p>
            <p className="text-xs text-muted-foreground">
              We&apos;ll reply shortly to {msgForm.phone}.
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setMsgSent(false)
                setMsgForm({ name: '', phone: '', message: '' })
              }}
            >
              Send Another Message
            </Button>
          </div>
        ) : (
          <form onSubmit={handleQuickMessage} className="space-y-3">
            <div className="grid gap-3 sm:grid-cols-2">
              <Input
                placeholder="Your Name"
                value={msgForm.name}
                onChange={(e) => setMsgForm({ ...msgForm, name: e.target.value })}
              />
              <Input
                type="tel"
                placeholder="Phone Number"
                value={msgForm.phone}
                onChange={(e) => setMsgForm({ ...msgForm, phone: e.target.value })}
              />
            </div>
            <Textarea
              placeholder="How can we help with your home or commercial project?"
              value={msgForm.message}
              onChange={(e) => setMsgForm({ ...msgForm, message: e.target.value })}
            />
            {msgError && <p className="text-xs text-destructive">{msgError}</p>}
            <Button type="submit" variant="secondary" className="w-full">
              Send Message
            </Button>
          </form>
        )}
      </Card>

      {/* Affiliates & Rating Dialog */}
      <Dialog
        open={reviewsOpen}
        onClose={() => setReviewsOpen(false)}
        title="Verified Affiliates & Reputation"
        description={`Serving North Atlanta since ${BUSINESS_INFO.founded}`}
      >
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-primary">
            <ShieldCheck className="h-4 w-4" />
            <span>Owner-Operated Craftsmanship</span>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {BUSINESS_INFO.guarantee}
          </p>
          <div className="flex flex-wrap gap-2">
            {BUSINESS_INFO.affiliates.map((aff) => (
              <Badge key={aff} variant="gold">
                {aff}
              </Badge>
            ))}
          </div>
        </div>
      </Dialog>
    </div>
  )
}
