import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { getPolicy, policies } from '@/lib/policies'
import { site } from '@/lib/site'

export function generateStaticParams() {
  return policies.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const policy = getPolicy(slug)
  if (!policy) return {}
  return { title: policy.title, description: policy.summary }
}

const anchor = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

export default async function PolicyPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const policy = getPolicy(slug)
  if (!policy) notFound()

  const idx = policies.findIndex((p) => p.slug === slug)
  const prev = policies[idx - 1]
  const next = policies[idx + 1]

  return (
    <>
      <header className="border-b border-ink-border bg-ink text-ink-foreground">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-14 md:px-6">
          <Link
            href="/policies"
            className="inline-flex w-fit items-center gap-1 text-sm text-ink-muted hover:text-ink-foreground"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Policy Library
          </Link>
          <p className="font-mono text-xs uppercase tracking-widest text-primary">
            P-{String(policy.number).padStart(2, '0')} · {policy.group}
          </p>
          <h1 className="text-balance text-4xl font-bold tracking-tight md:text-5xl">
            {policy.title}
          </h1>
          <p className="max-w-3xl text-pretty text-lg leading-relaxed text-ink-muted">
            {policy.summary}
          </p>
          <p className="font-mono text-xs text-ink-muted">
            Last updated {site.lastUpdated}
          </p>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:px-6 lg:grid-cols-12">
        <nav aria-label="On this page" className="lg:col-span-3">
          <div className="lg:sticky lg:top-28">
            <p className="mb-3 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
              On this page
            </p>
            <ol className="flex flex-col gap-1 border-l border-border text-sm">
              {policy.sections.map((s) => (
                <li key={s.heading}>
                  <a
                    href={`#${anchor(s.heading)}`}
                    className="-ml-px block border-l border-transparent py-1 pl-3 text-muted-foreground hover:border-primary hover:text-foreground"
                  >
                    {s.heading}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </nav>

        <article className="flex flex-col gap-10 lg:col-span-9 lg:max-w-3xl">
          {policy.sections.map((s, i) => (
            <section key={s.heading} id={anchor(s.heading)} className="scroll-mt-28">
              <h2 className="flex items-baseline gap-3 text-xl font-bold">
                <span className="font-mono text-xs text-primary">{i + 1}.</span>
                {s.heading}
              </h2>
              <div className="mt-3 flex flex-col gap-3 leading-relaxed text-muted-foreground">
                {s.paragraphs?.map((p) => <p key={p}>{p}</p>)}
                {s.list && (
                  <ul className="flex flex-col gap-2">
                    {s.list.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-teal" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          ))}

          <div className="rounded-lg border border-border bg-card p-5 text-sm leading-relaxed text-muted-foreground">
            Questions about this document? Contact{' '}
            <a href={`mailto:${site.emails.legal}`} className="font-semibold text-primary underline underline-offset-2">
              {site.emails.legal}
            </a>
            . Privacy matters:{' '}
            <a href={`mailto:${site.emails.privacy}`} className="font-semibold text-primary underline underline-offset-2">
              {site.emails.privacy}
            </a>
            .
          </div>

          <nav aria-label="Adjacent policies" className="grid gap-4 border-t border-border pt-8 sm:grid-cols-2">
            {prev ? (
              <Link href={`/policies/${prev.slug}`} className="rounded-lg border border-border p-4 hover:border-primary/60">
                <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">Previous</span>
                <span className="mt-1 block font-semibold">{prev.title}</span>
              </Link>
            ) : <span />}
            {next && (
              <Link href={`/policies/${next.slug}`} className="rounded-lg border border-border p-4 text-right hover:border-primary/60">
                <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">Next</span>
                <span className="mt-1 block font-semibold">{next.title}</span>
              </Link>
            )}
          </nav>
        </article>
      </div>
    </>
  )
}
