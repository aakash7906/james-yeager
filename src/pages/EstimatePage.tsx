import { useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  CheckCircle2,
  ClipboardCheck,
  FileImage,
  Phone,
  X,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { DatePicker } from '@/components/ui/date-picker'
import { Input, Textarea } from '@/components/ui/input'
import { CustomSelect } from '@/components/ui/select'
import { BUSINESS_INFO, SERVICES } from '@/data/clientData'
import type { EstimateFormData } from '@/types'

interface LocationState {
  preselectedService?: string
  preselectedOptions?: string[]
}

/** Multi-step Estimate Request workflow with validation, review step, and confirmation (Screen 3). */
export function EstimatePage() {
  const location = useLocation()
  const state = (location.state as LocationState | null) ?? {}
  const fileInputRef = useRef<HTMLInputElement | null>(null)

  const [step, setStep] = useState<'form' | 'review' | 'success'>('form')
  const [form, setForm] = useState<EstimateFormData>({
    name: '',
    phone: '',
    email: '',
    projectType: state.preselectedService ?? SERVICES[0].title,
    selectedOptions: state.preselectedOptions ?? [],
    city: '',
    timeline: '',
    vision: '',
    photoNames: [],
  })
  const [errors, setErrors] = useState<Partial<Record<keyof EstimateFormData, string>>>({})
  const [referenceCode] = useState(() =>
    `JY-${Math.floor(100000 + Math.random() * 900000)}`
  )

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof EstimateFormData, string>> = {}
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.'
    if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.'
    }
    if (!form.vision.trim()) {
      nextErrors.vision = 'Please share a brief description of your project goals.'
    }
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleContinueToReview = (e: React.FormEvent) => {
    e.preventDefault()
    if (validate()) {
      setStep('review')
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handleConfirmSubmit = () => {
    setStep('success')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files) return
    const names = Array.from(files).map((f) => f.name)
    setForm((prev) => ({
      ...prev,
      photoNames: Array.from(new Set([...prev.photoNames, ...names])).slice(0, 5),
    }))
  }

  const removePhoto = (name: string) => {
    setForm((prev) => ({
      ...prev,
      photoNames: prev.photoNames.filter((n) => n !== name),
    }))
  }

  if (step === 'success') {
    return (
      <div className="mx-auto max-w-lg space-y-5 py-4">
        <Card className="p-6 text-center sm:p-8">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-success/15 text-success">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <Badge variant="gold" className="mt-4">
            Request #{referenceCode}
          </Badge>
          <h1 className="mt-3 font-serif text-2xl font-bold text-foreground sm:text-3xl">
            Estimate Request Received
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Thank you, <span className="font-semibold text-foreground">{form.name}</span>.
            James Yeager will personally review your{' '}
            <span className="font-semibold text-foreground">{form.projectType}</span>{' '}
            request and reach out at{' '}
            <span className="font-semibold text-foreground">{form.phone}</span>.
          </p>

          <div className="mt-6 rounded-xl border border-border bg-muted/50 p-4 text-left text-xs space-y-1.5">
            <p className="font-semibold text-foreground">What happens next?</p>
            <p className="text-muted-foreground">
              1. James calls or texts to schedule a convenient walkthrough time.
            </p>
            <p className="text-muted-foreground">
              2. He measures your space, discusses materials, and provides a free written estimate.
            </p>
          </div>

          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
            <Link to="/" className="flex-1">
              <Button variant="secondary" className="w-full">
                Back to Home
              </Button>
            </Link>
            <a href={BUSINESS_INFO.phoneHref} className="flex-1">
              <Button variant="outline" className="w-full">
                <Phone className="h-4 w-4 text-primary" />
                <span>Call {BUSINESS_INFO.phoneDisplay}</span>
              </Button>
            </a>
          </div>
        </Card>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-xl space-y-5">
      {/* Header */}
      <header className="space-y-1">
        <h1 className="font-serif text-3xl font-bold tracking-tight text-foreground">
          Request an Estimate
        </h1>
        <p className="text-sm text-muted-foreground">
          {step === 'form'
            ? 'Step 1 of 2 · Project Scope'
            : 'Step 2 of 2 · Review & Confirm'}
        </p>
      </header>

      {step === 'form' ? (
        <Card className="p-5 sm:p-6">
          <form onSubmit={handleContinueToReview} noValidate className="space-y-4">
            {form.selectedOptions.length > 0 && (
              <div className="rounded-xl border border-border bg-accent/50 p-3">
                <p className="text-xs font-semibold text-accent-foreground">
                  Selected Scope Options
                </p>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {form.selectedOptions.map((opt) => (
                    <Badge key={opt} variant="outline" className="bg-card">
                      {opt}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-1.5">
              <label htmlFor="est-name" className="text-xs font-semibold text-foreground">
                Your Name
              </label>
              <Input
                id="est-name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g., Eleanor Vance"
              />
              {errors.name && (
                <p className="text-xs text-destructive">{errors.name}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="est-phone" className="text-xs font-semibold text-foreground">
                Phone Number
              </label>
              <Input
                id="est-phone"
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="(205) 907-1749"
              />
              {errors.phone && (
                <p className="text-xs text-destructive">{errors.phone}</p>
              )}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor="est-type" className="text-xs font-semibold text-foreground">
                  Project Type
                </label>
                <CustomSelect
                  id="est-type"
                  ariaLabel="Project Type"
                  value={form.projectType}
                  onValueChange={(val) => setForm({ ...form, projectType: val })}
                  options={[
                    ...SERVICES.map((s) => s.title),
                    'Multiple Projects / Whole Home',
                  ]}
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="est-date" className="text-xs font-semibold text-foreground">
                  Preferred Consultation Date
                </label>
                <DatePicker
                  id="est-date"
                  value={form.timeline}
                  onChange={(iso) => setForm({ ...form, timeline: iso })}
                  placeholder="Select a date (optional)"
                />
              </div>
            </div>

            {/* Attach Photos */}
            <div className="space-y-1.5">
              <span className="text-xs font-semibold text-foreground">
                Attach Photos of Your Space (Optional)
              </span>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={handlePhotoChange}
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex w-full flex-col items-center justify-center gap-1.5 rounded-xl border border-dashed border-outline bg-muted/40 px-4 py-5 text-center transition hover:bg-muted cursor-pointer"
              >
                <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                  <Camera className="h-4 w-4 text-primary" />
                  <span>Attach Photos of Your Space</span>
                </div>
                <span className="text-xs text-muted-foreground">
                  Snap photos or upload inspiration (up to 5 files)
                </span>
              </button>

              {form.photoNames.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {form.photoNames.map((name) => (
                    <span
                      key={name}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-muted px-2.5 py-1 text-xs text-foreground"
                    >
                      <FileImage className="h-3 w-3 text-primary" />
                      <span className="max-w-[140px] truncate">{name}</span>
                      <button
                        type="button"
                        onClick={() => removePhoto(name)}
                        aria-label={`Remove ${name}`}
                        className="text-muted-foreground hover:text-foreground cursor-pointer"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="est-vision" className="text-xs font-semibold text-foreground">
                Project Vision
              </label>
              <Textarea
                id="est-vision"
                value={form.vision}
                onChange={(e) => setForm({ ...form, vision: e.target.value })}
                placeholder="Describe your goals, room dimensions, or preferred timeline..."
              />
              {errors.vision && (
                <p className="text-xs text-destructive">{errors.vision}</p>
              )}
            </div>

            <Button type="submit" variant="secondary" size="lg" className="w-full">
              <span>Review Estimate Request</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </form>
        </Card>
      ) : (
        <Card className="p-5 sm:p-6 space-y-5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-accent-foreground">
              <ClipboardCheck className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-serif text-lg font-bold text-foreground">
                Review Your Details
              </h2>
              <p className="text-xs text-muted-foreground">
                Confirm your project information before submitting.
              </p>
            </div>
          </div>

          <dl className="divide-y divide-border rounded-xl border border-border bg-muted/30 px-4 text-sm">
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-muted-foreground">Name</dt>
              <dd className="font-medium text-foreground text-right">{form.name}</dd>
            </div>
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-muted-foreground">Phone</dt>
              <dd className="font-medium text-foreground text-right">{form.phone}</dd>
            </div>
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-muted-foreground">Project Type</dt>
              <dd className="font-medium text-foreground text-right">{form.projectType}</dd>
            </div>
            {form.city && (
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-muted-foreground">Location</dt>
                <dd className="font-medium text-foreground text-right">{form.city}</dd>
              </div>
            )}
            <div className="py-3 space-y-1">
              <dt className="text-muted-foreground">Project Vision</dt>
              <dd className="text-foreground leading-relaxed">{form.vision}</dd>
            </div>
            {form.photoNames.length > 0 && (
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-muted-foreground">Attached Photos</dt>
                <dd className="font-medium text-foreground text-right">
                  {form.photoNames.length} file(s)
                </dd>
              </div>
            )}
          </dl>

          <div className="flex flex-col gap-2.5 sm:flex-row">
            <Button
              type="button"
              variant="outline"
              className="sm:w-1/3"
              onClick={() => setStep('form')}
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Edit</span>
            </Button>
            <Button
              type="button"
              variant="secondary"
              size="lg"
              className="flex-1"
              onClick={handleConfirmSubmit}
            >
              <span>Submit Estimate Request</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </Card>
      )}
    </div>
  )
}
