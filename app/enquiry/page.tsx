import type { Metadata } from 'next'
import Image from 'next/image'
import { Mail, Clock, FileText } from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { EnquiryForm } from '@/components/enquiry/enquiry-form'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Business Enquiry — Scope Your Office Infrastructure Project',
  description:
    'Structured B2B intake for office networks, business print fleets, and commercial camera deployments in India and the United States.',
}

const expectations = [
  { icon: Mail, title: 'Email-first reply', body: `A scoping engineer replies from ${site.emails.enquiries} within one business day.` },
  { icon: FileText, title: 'Written scope & price', body: 'You receive a Statement of Work before any access or payment is discussed.' },
  { icon: Clock, title: 'Business hours', body: `India: ${site.hours.india}. US: ${site.hours.us}.` },
]

export default function EnquiryPage() {
  return (
    <>
      <PageHero
        eyebrow="Business Enquiry"
        title="Tell us about the environment. We’ll come back with a scope."
        description="This form is for commercial organisations only. We do not provide consumer or home device support."
      />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:px-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <EnquiryForm />
        </div>
        <aside className="flex flex-col gap-6 lg:col-span-5">
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-border">
            <Image src="/images/engineers-review.png" alt="Engineers reviewing an office network topology" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          </div>
          <ul className="flex flex-col gap-3">
            {expectations.map((e) => {
              const Icon = e.icon
              return (
                <li key={e.title} className="flex gap-4 rounded-lg border border-border bg-card p-4">
                  <Icon className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                  <div>
                    <p className="font-semibold">{e.title}</p>
                    <p className="text-sm leading-relaxed text-muted-foreground">{e.body}</p>
                  </div>
                </li>
              )
            })}
          </ul>
        </aside>
      </div>
    </>
  )
}
