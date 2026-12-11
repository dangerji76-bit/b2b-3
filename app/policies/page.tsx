import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { policies, policyGroups } from '@/lib/policies'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Policy Library — Privacy, Service Terms, Compliance & Disclosures',
  description:
    'All 15 Easy IT Setup policies: privacy (DPDP, GDPR, CCPA/CPRA), service terms, remote access authorisation, DPA, field partner disclosure, refunds, and more.',
}

export default function PoliciesPage() {
  return (
    <>
      <PageHero
        eyebrow={`Policy Library · ${policies.length} documents`}
        title="Every policy that governs how we work, in one place."
        description={`Plain-language legal and compliance documents for procurement, legal, and security reviewers. Last updated ${site.lastUpdated}.`}
      />
      <div className="mx-auto flex max-w-7xl flex-col gap-14 px-4 py-14 md:px-6">
        {policyGroups.map((group) => (
          <section key={group} aria-labelledby={`group-${group}`}>
            <h2
              id={`group-${group}`}
              className="mb-5 font-mono text-xs uppercase tracking-widest text-muted-foreground"
            >
              {group}
            </h2>
            <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {policies
                .filter((p) => p.group === group)
                .map((p) => (
                  <li key={p.slug}>
                    <Link
                      href={`/policies/${p.slug}`}
                      className="group flex h-full flex-col gap-3 rounded-lg border border-border bg-card p-5 transition-colors hover:border-primary/60"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs text-primary">
                          P-{String(p.number).padStart(2, '0')}
                        </span>
                        <ArrowUpRight
                          className="size-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </div>
                      <h3 className="font-bold">{p.title}</h3>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {p.summary}
                      </p>
                    </Link>
                  </li>
                ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  )
}
