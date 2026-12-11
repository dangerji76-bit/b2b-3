'use client'

import Image from 'next/image'
import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { cn } from '@/lib/utils'
import { processSteps } from '@/lib/process'

gsap.registerPlugin(ScrollTrigger)

export function WorkflowScroll() {
  const root = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)

  useLayoutEffect(() => {
    const el = root.current
    if (!el) return
    const ctx = gsap.context(() => {
      const steps = gsap.utils.toArray<HTMLElement>('[data-step]')
      steps.forEach((step, i) => {
        ScrollTrigger.create({
          trigger: step,
          start: 'top 55%',
          end: 'bottom 55%',
          onToggle: (self) => self.isActive && setActive(i),
        })
      })
      gsap.fromTo(
        '[data-progress]',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '[data-steps]',
            start: 'top 55%',
            end: 'bottom 55%',
            scrub: true,
          },
        },
      )
    }, el)
    return () => ctx.revert()
  }, [])

  const current = processSteps[active]

  return (
    <section ref={root} className="border-b border-ink-border bg-ink text-ink-foreground">
      <div className="mx-auto max-w-7xl px-4 py-20 md:px-6">
        <div className="flex max-w-2xl flex-col gap-3">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">
            Diagnostic workflow
          </p>
          <h2 className="text-balance text-3xl font-bold tracking-tight md:text-4xl">
            Nothing changes in your environment until you have approved it in
            writing.
          </h2>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-32 flex flex-col gap-4">
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-ink-border">
                {processSteps.map((s, i) => (
                  <Image
                    key={s.id}
                    src={s.image}
                    alt={i === active ? s.imageAlt : ''}
                    fill
                    sizes="40vw"
                    className={cn(
                      'object-cover transition-opacity duration-700',
                      i === active ? 'opacity-100' : 'opacity-0',
                    )}
                  />
                ))}
              </div>
              <div className="rounded-lg border border-ink-border p-4">
                <p className="font-mono text-[11px] uppercase tracking-widest text-ink-muted">
                  Output of this stage
                </p>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {current.outputs.map((o) => (
                    <li key={o} className="rounded bg-ink-border px-2 py-1 font-mono text-xs">
                      {o}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <ol data-steps className="relative flex flex-col gap-6 lg:col-span-7">
            <span className="absolute bottom-0 left-[19px] top-0 w-px bg-ink-border" aria-hidden="true" />
            <span
              data-progress
              className="absolute bottom-0 left-[19px] top-0 w-px origin-top bg-primary"
              aria-hidden="true"
            />
            {processSteps.map((s, i) => (
              <li
                key={s.id}
                data-step
                className={cn(
                  'relative flex gap-6 rounded-lg border p-6 transition-colors duration-500',
                  i === active ? 'border-primary/60 bg-ink-border/40' : 'border-ink-border',
                )}
              >
                <span
                  className={cn(
                    'relative z-10 -ml-6 flex size-10 shrink-0 items-center justify-center rounded-full border font-mono text-xs transition-colors',
                    i <= active ? 'border-primary bg-primary text-primary-foreground' : 'border-ink-border bg-ink text-ink-muted',
                  )}
                  aria-hidden="true"
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="flex flex-col gap-2">
                  <h3 className="text-xl font-bold">{s.title}</h3>
                  <p className="leading-relaxed text-ink-muted">{s.summary}</p>
                  <p className="font-mono text-xs text-teal">{s.gate}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
