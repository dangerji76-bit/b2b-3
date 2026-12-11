import type { Metadata } from 'next'
import { PageHero } from '@/components/page-hero'
import { GuideDirectory } from '@/components/guides/guide-directory'
import { Triage } from '@/components/guides/triage'
import { CtaBand } from '@/components/cta-band'
import { guideCategories, type GuideCategory } from '@/lib/guides'

export const metadata: Metadata = {
  title: 'Field Guides — Office Networks, Business Printers & Commercial Cameras',
  description:
    'Filterable B2B field guides for office administrators and IT leads: 9 office network, 12 business printer, and 5 commercial camera guides.',
}

export default async function GuidesPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>
}) {
  const { category } = await searchParams
  const initial = guideCategories.includes(category as GuideCategory)
    ? (category as GuideCategory)
    : 'All'

  return (
    <>
      <PageHero
        eyebrow="Field Guides · 26 references"
        title="Reference guides for the people who run the office."
        description="Practical, vendor-neutral checklists for office administrators and IT leads. Use them to plan, triage, and brief — then apply changes through your own change control."
      />
      <div className="mx-auto flex max-w-7xl flex-col gap-14 px-4 py-14 md:px-6">
        <Triage />
        <section aria-label="Guide directory">
          <GuideDirectory initialCategory={initial} />
        </section>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Guides are general reference material and do not replace a scoped
          review of your environment. Product names are mentioned only for
          compatibility; we are not affiliated with any manufacturer.
        </p>
      </div>
      <CtaBand />
    </>
  )
}
