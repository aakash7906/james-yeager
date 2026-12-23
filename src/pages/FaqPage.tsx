import { Link } from 'react-router-dom'
import { ArrowRight, Phone } from 'lucide-react'
import { AccordionItem } from '@/components/ui/accordion'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { BUSINESS_INFO, FAQ_ITEMS } from '@/data/clientData'

const GROUPS = [
  'Free Estimates & Getting Started',
  'About Our Work',
  'Planning Your Project',
] as const

/** Frequently Asked Questions page built with authentic client Q&As. */
export function FaqPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <header className="space-y-1">
        <h1 className="font-serif text-3xl font-bold tracking-tight text-foreground">
          Frequently Asked Questions
        </h1>
        <p className="text-sm text-muted-foreground">
          Clear answers about free estimates, scheduling, and how we work.
        </p>
      </header>

      <div className="space-y-6">
        {GROUPS.map((groupName) => {
          const items = FAQ_ITEMS.filter((item) => item.group === groupName)
          return (
            <section key={groupName} className="space-y-2.5">
              <h2 className="font-serif text-lg font-bold text-foreground">
                {groupName}
              </h2>
              <div className="space-y-2.5">
                {items.map((faq, idx) => (
                  <AccordionItem
                    key={faq.id}
                    question={faq.question}
                    answer={faq.answer}
                    defaultOpen={groupName === 'Free Estimates & Getting Started' && idx === 0}
                  />
                ))}
              </div>
            </section>
          )
        })}
      </div>

      <Card className="p-5 sm:p-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h3 className="font-serif text-lg font-bold text-foreground">
            Still Have Questions?
          </h3>
          <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
            Text or call James directly at {BUSINESS_INFO.phoneDisplay} for a straight answer.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <a href={BUSINESS_INFO.phoneHref}>
            <Button variant="outline" size="sm">
              <Phone className="h-3.5 w-3.5 text-primary" />
              <span>Call Now</span>
            </Button>
          </a>
          <Link to="/estimate">
            <Button variant="secondary" size="sm">
              <span>Free Estimate</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  )
}
