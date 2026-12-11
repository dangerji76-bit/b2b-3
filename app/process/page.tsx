import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ShieldCheck } from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { CtaBand } from '@/components/cta-band'
import { Reveal } from '@/components/reveal'
import { processSteps } from '@/lib/process'

export const metadata: Metadata = {
  title: 'Review Process — Scope, Review, Change Control, Handover',
  description:
    'Our four-stage B2B engagement process: scope intake, authorised remote or on-site review, change-controlled execution, and full handover documentation.',
}

const guarantees = [
  'We never initiate contact or request access without an engagement',
  'Remote sessions are hosted by you and can be ended at any time',
  'Written price before work; no payment by phone, gift card, or crypto',
  'No administrative access retained after handover',
]

export default function ProcessPage() {
  return (
    <>
      <PageHero
        eyebrow="Review Process"
        title="Four gated stages. Each one ends with something in writing."
        description="Our process is built for organisations that need predictability: defined scope, authorised access, controlled change, and documentation you keep."
        image="/images/engineers-review.png"
        imageAlt="Two engineers reviewing a network topology diagram on a large monitor"
      />

      <div className="mx-auto max-w-7xl px-4 py-16 md:px-6">
        <ol className="flex flex-col gap-16">
          {processSteps.map((s, i) => (
            <li key={s.id}>
              <Reveal className="grid gap-8 lg:grid-cols-12 lg:items-center">
                <div
                  data-reveal
                  className={`relative aspect-[4/3] overflow-hidden rounded-lg border border-border lg:col-span-5 ${i % 2 ? 'lg:order-2' : ''}`}
                >
                  <Image src={s.image} alt={s.imageAlt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
                </div>
                <div data-reveal className="flex flex-col gap-4 lg:col-span-7">
                  <p className="font-mono text-xs uppercase tracking-widest text-primary">
                    Stage {i + 1} of {processSteps.length}
                  </p>
                  <h2 className="text-balance text-3xl font-bold tracking-tight">{s.title}</h2>
                  <p className="leading-relaxed text-muted-foreground">{s.summary}</p>
                  <ul className="grid gap-2 sm:grid-cols-2">
                    {s.details.map((d) => (
                      <li key={d} className="flex gap-2 rounded-md border border-border bg-card p-3 text-sm leading-relaxed">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-teal" aria-hidden="true" />
                        {d}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs text-teal">{s.gate}</span>
                  </div>
                  <ul className="flex flex-wrap gap-2">
                    {s.outputs.map((o) => (
                      <li key={o} className="rounded bg-ink px-2 py-1 font-mono text-xs text-ink-foreground">
                        {o}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>

        <section aria-labelledby="guarantees" className="mt-20 rounded-xl border border-border bg-card p-6 md:p-8">
          <div className="flex items-center gap-3">
            <ShieldCheck className="size-6 text-teal" aria-hidden="true" />
            <h2 id="guarantees" className="text-2xl font-bold tracking-tight">
              Commitments that apply to every stage
            </h2>
          </div>
          <ul className="mt-6 grid gap-3 md:grid-cols-2">
            {guarantees.map((g) => (
              <li key={g} className="rounded-md bg-muted p-4 text-sm leading-relaxed">
                {g}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-muted-foreground">
            See the{' '}
            <Link href="/policies/remote-access-authorisation" className="font-semibold text-primary underline underline-offset-2">
              Remote Access Authorisation
            </Link>{' '}
            and{' '}
            <Link href="/policies/business-service-terms" className="font-semibold text-primary underline underline-offset-2">
              Business Service Terms
            </Link>
            .
          </p>
        </section>
      </div>
      <CtaBand />
    </>
  )
}
