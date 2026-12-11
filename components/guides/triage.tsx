import Link from 'next/link'
import { Monitor, Building2 } from 'lucide-react'

const columns = [
  {
    icon: Monitor,
    title: 'One desk',
    tone: 'bg-accent text-accent-foreground',
    signs: [
      'Only one person or device is affected',
      'Colleagues on the same network or printer are fine',
      'The problem follows the device, not the location',
    ],
    next: 'Start with the device, its cable or Wi-Fi connection, and its local queue or driver. The single-desk guides walk through isolation in under ten minutes.',
  },
  {
    icon: Building2,
    title: 'Whole office',
    tone: 'bg-secondary text-primary',
    signs: [
      'Several people, a floor, or a whole site is affected',
      'Problems began after a change, move, or ISP work',
      'Shared resources — printers, cameras, shares — fail together',
    ],
    next: 'This points to the network design, gateway, print server, or NVR. Avoid ad-hoc fixes at individual desks and treat it as a scoped review.',
  },
]

export function Triage() {
  return (
    <section aria-labelledby="triage-title" className="rounded-xl border border-border bg-card p-6 md:p-8">
      <div className="flex max-w-2xl flex-col gap-2">
        <p className="font-mono text-xs uppercase tracking-widest text-teal">Triage first</p>
        <h2 id="triage-title" className="text-balance text-2xl font-bold tracking-tight md:text-3xl">
          One desk or the whole office?
        </h2>
        <p className="leading-relaxed text-muted-foreground">
          The fastest way to reduce downtime is to know the blast radius before
          touching anything.
        </p>
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {columns.map((c) => {
          const Icon = c.icon
          return (
            <div key={c.title} className="flex flex-col gap-4 rounded-lg border border-border p-5">
              <div className="flex items-center gap-3">
                <span className={`flex size-10 items-center justify-center rounded-md ${c.tone}`}>
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="text-lg font-bold">{c.title}</h3>
              </div>
              <ul className="flex flex-col gap-2 text-sm">
                {c.signs.map((s) => (
                  <li key={s} className="flex gap-2 leading-relaxed">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                    {s}
                  </li>
                ))}
              </ul>
              <p className="mt-auto rounded-md bg-muted p-4 text-sm leading-relaxed text-muted-foreground">
                {c.next}
              </p>
            </div>
          )
        })}
      </div>
      <p className="mt-6 text-sm text-muted-foreground">
        Office-wide issue?{' '}
        <Link href="/enquiry" className="font-semibold text-primary underline underline-offset-2">
          Submit a scoped enquiry
        </Link>{' '}
        rather than changing settings desk by desk.
      </p>
    </section>
  )
}
