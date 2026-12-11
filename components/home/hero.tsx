'use client'

import dynamic from 'next/dynamic'
import Link from 'next/link'
import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ArrowRight } from 'lucide-react'
import { regionScope, type Region } from '@/lib/regions'
import { RegionToggle } from '@/components/home/region-toggle'

const NetworkCanvas = dynamic(
  () => import('@/components/home/network-canvas').then((m) => m.NetworkCanvas),
  { ssr: false },
)

export function Hero() {
  const [region, setRegion] = useState<Region>('india')
  const root = useRef<HTMLElement>(null)
  const summaryRef = useRef<HTMLDivElement>(null)
  const scope = regionScope[region]

  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.from('[data-hero="eyebrow"]', { y: 12, opacity: 0, duration: 0.5 })
        .from('[data-hero="title"] span', { yPercent: 100, opacity: 0, duration: 0.8, stagger: 0.08 }, '-=0.2')
        .from('[data-hero="copy"]', { y: 16, opacity: 0, duration: 0.6 }, '-=0.4')
        .from('[data-hero="controls"] > *', { y: 12, opacity: 0, duration: 0.5, stagger: 0.08 }, '-=0.3')
        .from('[data-hero="canvas"]', { opacity: 0, scale: 0.96, duration: 1.1 }, 0.2)
        .from('[data-hero="legend"] > *', { opacity: 0, y: 8, stagger: 0.06, duration: 0.4 }, '-=0.6')
    }, root)
    return () => ctx.revert()
  }, [])

  const changeRegion = (next: Region) => {
    if (next === region) return
    const el = summaryRef.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setRegion(next)
      return
    }
    gsap.to(el, {
      opacity: 0,
      y: -6,
      duration: 0.18,
      onComplete: () => {
        setRegion(next)
        gsap.fromTo(el, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.3 })
      },
    })
  }

  return (
    <section
      ref={root}
      className="relative overflow-hidden border-b border-ink-border bg-ink text-ink-foreground"
    >
      <div className="grid-lines absolute inset-0 opacity-30" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl gap-8 px-4 pb-12 pt-14 md:px-6 lg:grid-cols-12 lg:items-center lg:pb-20 lg:pt-20">
        <div className="flex flex-col gap-6 lg:col-span-6">
          <p data-hero="eyebrow" className="font-mono text-xs uppercase tracking-widest text-primary">
            B2B workplace infrastructure · India & United States
          </p>
          <h1
            data-hero="title"
            className="text-balance text-4xl font-bold leading-[1.08] tracking-tight md:text-6xl"
          >
            <span className="inline-block">Office networks,</span>{' '}
            <span className="inline-block">print fleets &amp;</span>{' '}
            <span className="inline-block text-primary">camera systems</span>{' '}
            <span className="inline-block">— set up properly.</span>
          </h1>
          <p data-hero="copy" className="max-w-xl text-pretty text-lg leading-relaxed text-ink-muted">
            Easy IT Setup is an independent consultancy that scopes, configures,
            and documents commercial workplace infrastructure. Every change is
            authorised, change-controlled, and handed back to you in writing.
          </p>

          <div data-hero="controls" className="flex flex-col gap-5">
            <RegionToggle value={region} onChange={changeRegion} tone="dark" />
            <div
              ref={summaryRef}
              aria-live="polite"
              className="rounded-lg border border-ink-border bg-ink/60 p-4"
            >
              <p className="font-mono text-[11px] uppercase tracking-widest text-ink-muted">
                {scope.label} delivery · {scope.hours}
              </p>
              <p className="mt-1 font-semibold">{scope.headline}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/enquiry"
                className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Start a business enquiry
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                href="/process"
                className="inline-flex items-center rounded-md border border-ink-border px-5 py-3 text-sm font-semibold text-ink-foreground transition-colors hover:bg-ink-border"
              >
                See the review process
              </Link>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 lg:col-span-6">
          <div
            data-hero="canvas"
            className="relative h-[340px] w-full overflow-hidden rounded-xl border border-ink-border md:h-[460px]"
          >
            <NetworkCanvas region={region} />
            <p className="sr-only">
              Decorative diagram showing an India office node and a United
              States office node connected to each other, each linked to
              network switches, business printers, and commercial cameras. The{' '}
              {scope.label} node is currently highlighted.
            </p>
          </div>
          <ul
            data-hero="legend"
            className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-[11px] uppercase tracking-widest text-ink-muted"
          >
            <li className="flex items-center gap-2">
              <span className="size-2 rounded-sm bg-primary" aria-hidden="true" /> Network
            </li>
            <li className="flex items-center gap-2">
              <span className="size-2 rounded-sm bg-teal" aria-hidden="true" /> Printers
            </li>
            <li className="flex items-center gap-2">
              <span className="size-2 rounded-full bg-ink-muted" aria-hidden="true" /> Cameras
            </li>
            <li className="flex items-center gap-2">
              <span className="h-px w-4 border-t border-dashed border-primary" aria-hidden="true" /> IN ↔ US engineering link
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
