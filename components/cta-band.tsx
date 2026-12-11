import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export function CtaBand() {
  return (
    <section className="border-t border-border bg-card">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-14 md:flex-row md:items-center md:justify-between md:px-6">
        <div className="flex max-w-2xl flex-col gap-2">
          <h2 className="text-balance text-2xl font-bold tracking-tight md:text-3xl">
            Planning an office network, print fleet, or camera rollout?
          </h2>
          <p className="leading-relaxed text-muted-foreground">
            Send a structured scope. We reply by email within one business day
            with questions, a delivery mode recommendation, and next steps —
            no calls required.
          </p>
        </div>
        <Link
          href="/enquiry"
          className="inline-flex shrink-0 items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Start a business enquiry
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  )
}
