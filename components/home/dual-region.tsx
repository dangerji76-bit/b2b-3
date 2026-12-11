'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { Check, Handshake, Minus } from 'lucide-react'
import { regionScope, type Region } from '@/lib/regions'
import { RegionToggle } from '@/components/home/region-toggle'
import { Reveal } from '@/components/reveal'

const statusMeta = {
  included: { icon: Check, label: 'Included', cls: 'bg-accent text-accent-foreground' },
  partner: { icon: Handshake, label: 'Field partner', cls: 'bg-secondary text-primary' },
  'not-offered': { icon: Minus, label: 'Not offered', cls: 'bg-muted text-muted-foreground' },
} as const

export function DualRegion() {
  const [region, setRegion] = useState<Region>('india')
  const panel = useRef<HTMLDivElement>(null)
  const first = useRef(true)
  const scope = regionScope[region]

  useLayoutEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    if (!panel.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.fromTo('[data-swap]', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.45, stagger: 0.05, ease: 'power2.out' })
      gsap.fromTo('[data-swap-img]', { opacity: 0, scale: 1.04 }, { opacity: 1, scale: 1, duration: 0.6, ease: 'power2.out' })
    }, panel)
    return () => ctx.revert()
  }, [region])

  return (
    <section id="regions" className="border-b border-border">
      <div className="mx-auto max-w-7xl px-4 py-20 md:px-6">
        <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="flex max-w-2xl flex-col gap-3" data-reveal>
            <p className="font-mono text-xs uppercase tracking-widest text-teal">
              Dual-region delivery
            </p>
            <h2 className="text-balance text-3xl font-bold tracking-tight md:text-4xl">
              What you get depends on where your office is. We say so up front.
            </h2>
          </div>
          <div data-reveal>
            <RegionToggle value={region} onChange={setRegion} />
          </div>
        </Reveal>

        <div ref={panel} className="mt-10 grid gap-6 lg:grid-cols-12">
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-border lg:col-span-5 lg:aspect-auto">
            <Image
              key={scope.image}
              data-swap-img
              src={scope.image}
              alt={scope.imageAlt}
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-ink/85 p-4 text-ink-foreground">
              <p className="font-mono text-[11px] uppercase tracking-widest text-ink-muted">
                {scope.short} · {scope.hours}
              </p>
              <p className="mt-1 font-semibold">{scope.headline}</p>
            </div>
          </div>

          <div className="flex flex-col gap-5 rounded-lg border border-border bg-card p-6 lg:col-span-7">
            <p data-swap className="leading-relaxed text-muted-foreground">
              {scope.delivery}
            </p>
            <ul className="divide-y divide-border rounded-md border border-border">
              {scope.capabilities.map((c) => {
                const meta = statusMeta[c.status]
                const Icon = meta.icon
                return (
                  <li data-swap key={c.label} className="flex items-center justify-between gap-4 p-4">
                    <div>
                      <p className="font-semibold">{c.label}</p>
                      <p className="text-sm text-muted-foreground">{c.note}</p>
                    </div>
                    <span
                      className={`inline-flex shrink-0 items-center gap-1.5 rounded-md px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider ${meta.cls}`}
                    >
                      <Icon className="size-3.5" aria-hidden="true" />
                      {meta.label}
                    </span>
                  </li>
                )
              })}
            </ul>
            {region === 'us' && (
              <p data-swap className="rounded-md bg-muted p-4 text-sm leading-relaxed text-muted-foreground">
                US field partners are independent, locally insured technicians
                coordinated by us and approved by you for each visit. Our
                network is being built market by market — availability in your
                city is confirmed during scope intake.{' '}
                <Link href="/policies/subprocessors-and-field-partners" className="font-semibold text-primary underline underline-offset-2">
                  Field partner disclosure
                </Link>
              </p>
            )}
          </div>
        </div>

        <div className="mt-6 overflow-x-auto rounded-lg border border-border bg-card">
          <table className="w-full min-w-[560px] text-left text-sm">
            <caption className="sr-only">Comparison of India and United States delivery</caption>
            <thead className="border-b border-border bg-muted font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
              <tr>
                <th scope="col" className="p-4 font-medium">Capability</th>
                <th scope="col" className="p-4 font-medium">India</th>
                <th scope="col" className="p-4 font-medium">United States</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {regionScope.india.capabilities.map((c, i) => (
                <tr key={c.label}>
                  <th scope="row" className="p-4 font-semibold">{c.label}</th>
                  <td className="p-4 text-muted-foreground">
                    {statusMeta[c.status].label}
                  </td>
                  <td className="p-4 text-muted-foreground">
                    {statusMeta[regionScope.us.capabilities[i].status].label}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
