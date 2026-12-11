import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { PageHero } from '@/components/page-hero'
import { CtaBand } from '@/components/cta-band'
import { Reveal } from '@/components/reveal'
import { independenceStatement, site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'The Business — Who We Are and How We Operate',
  description:
    'Easy IT Setup is an independent B2B workplace infrastructure consultancy headquartered in Bengaluru, India, serving businesses in India and the United States.',
}

const facts = [
  { term: 'Trading name', value: site.name },
  { term: 'Headquarters', value: site.hq },
  { term: 'Business type', value: 'B2B consulting & configuration services' },
  { term: 'Clients', value: 'Commercial organisations only — no consumer support' },
  { term: 'India delivery', value: 'On-site visits + remote' },
  { term: 'US delivery', value: 'Remote from India + optional vetted field partner' },
  { term: 'Sells hardware?', value: 'No — client-supplied equipment only' },
  { term: 'Enquiries', value: site.emails.enquiries },
]

const principles = [
  { title: 'Documentation over dependency', body: 'Every engagement ends with diagrams, exports, and runbooks that let you maintain your own environment — with us or without us.' },
  { title: 'Honest scope by region', body: 'We tell US clients plainly that physical work requires a local partner. We never promise a visit we cannot staff.' },
  { title: 'Authorised, observable access', body: 'You host remote sessions, you can watch them, and you revoke access when they end.' },
  { title: 'Vendor-neutral advice', body: 'We do not resell hardware or take manufacturer commissions, so recommendations are based on fit, not margin.' },
]

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="The Business"
        title="An infrastructure consultancy, not a help desk."
        description="We are a small engineering team in Bengaluru designing and configuring the networks, print fleets, and camera systems that offices run on — for businesses in India and the United States."
        image="/images/office-india.png"
        imageAlt="Commercial office floor in India"
      />

      <div className="mx-auto max-w-7xl px-4 py-16 md:px-6">
        <div className="grid gap-12 lg:grid-cols-12">
          <section aria-labelledby="identity" className="lg:col-span-5">
            <h2 id="identity" className="text-2xl font-bold tracking-tight">Business identity</h2>
            <dl className="mt-6 divide-y divide-border rounded-lg border border-border bg-card">
              {facts.map((f) => (
                <div key={f.term} className="grid grid-cols-5 gap-4 p-4 text-sm">
                  <dt className="col-span-2 font-mono text-xs uppercase tracking-wider text-muted-foreground">{f.term}</dt>
                  <dd className="col-span-3 font-medium">{f.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Company registration, GSTIN, and registered office details are
              printed on every quotation and invoice and provided on request
              before any engagement.{' '}
              <Link href="/policies/business-identity-disclosure" className="font-semibold text-primary underline underline-offset-2">
                Full disclosure
              </Link>
            </p>
          </section>

          <section aria-labelledby="principles" className="lg:col-span-7">
            <h2 id="principles" className="text-2xl font-bold tracking-tight">How we operate</h2>
            <Reveal className="mt-6 grid gap-4 sm:grid-cols-2">
              {principles.map((p) => (
                <article key={p.title} data-reveal className="rounded-lg border border-border bg-card p-5">
                  <h3 className="font-bold">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
                </article>
              ))}
            </Reveal>
          </section>
        </div>

        <section aria-labelledby="regions" className="mt-20 grid gap-6 md:grid-cols-2">
          <h2 id="regions" className="sr-only">Where we work</h2>
          {[
            { img: '/images/office-india.png', alt: 'Office in India', label: 'India', body: `Engineers based in ${site.hq} travel to client offices across serviced business hubs for surveys, installation, and go-live. Hours: ${site.hours.india}.` },
            { img: '/images/office-us.png', alt: 'Office in the United States', label: 'United States', body: `Delivered remotely by the same India team during scheduled overlap windows (${site.hours.us}). We do not operate a US office. Physical tasks use an independent field partner you approve.` },
          ].map((r) => (
            <article key={r.label} className="overflow-hidden rounded-lg border border-border bg-card">
              <div className="relative aspect-[16/9]">
                <Image src={r.img} alt={r.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold">{r.label}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{r.body}</p>
              </div>
            </article>
          ))}
        </section>

        <section aria-labelledby="independence" className="mt-16 rounded-xl border border-ink-border bg-ink p-6 text-ink-foreground md:p-8">
          <h2 id="independence" className="text-xl font-bold">Independence</h2>
          <p className="mt-3 leading-relaxed text-ink-muted">{independenceStatement}</p>
        </section>
      </div>
      <CtaBand />
    </>
  )
}
