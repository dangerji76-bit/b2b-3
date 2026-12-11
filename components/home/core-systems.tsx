import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'

const systems = [
  {
    code: 'NET',
    title: 'Office Networks',
    image: '/images/server-rack.png',
    alt: 'Enterprise server rack with neatly dressed structured patch cabling',
    body: 'LAN and Wi-Fi architecture, VLAN segmentation, gateway and firewall configuration, structured cabling plans, and multi-site connectivity.',
    deliverables: ['Topology diagram', 'IP & VLAN plan', 'Firewall rule register'],
    guides: 9,
  },
  {
    code: 'PRT',
    title: 'Business Printers',
    image: '/images/office-printer.png',
    alt: 'Commercial multifunction laser printer in a corporate print area',
    body: 'Print fleet consolidation, print server and queue design, driver standardisation, secure release, and scan-to-folder or scan-to-email workflows.',
    deliverables: ['Fleet inventory', 'Queue & driver map', 'Scan workflow runbook'],
    guides: 12,
  },
  {
    code: 'CAM',
    title: 'Commercial Cameras',
    image: '/images/poe-camera.png',
    alt: 'Ceiling-mounted commercial PoE dome camera in an office corridor',
    body: 'Camera placement planning, PoE power budgeting, NVR configuration, retention sizing, and isolation of camera traffic from business networks.',
    deliverables: ['Placement plan', 'PoE budget sheet', 'Retention & access policy'],
    guides: 5,
  },
]

export function CoreSystems() {
  return (
    <section className="border-b border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-20 md:px-6">
        <Reveal className="flex max-w-2xl flex-col gap-3">
          <p data-reveal className="font-mono text-xs uppercase tracking-widest text-primary">
            Core B2B systems
          </p>
          <h2 data-reveal className="text-balance text-3xl font-bold tracking-tight md:text-4xl">
            Three systems every office depends on. Each one handed over with
            documentation you own.
          </h2>
        </Reveal>

        <Reveal className="mt-12 grid gap-6 md:grid-cols-3">
          {systems.map((s) => (
            <article
              key={s.code}
              data-reveal
              className="group flex flex-col overflow-hidden rounded-lg border border-border bg-background transition-shadow hover:shadow-lg hover:shadow-ink/5"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={s.image}
                  alt={s.alt}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded bg-ink px-2 py-1 font-mono text-[11px] tracking-widest text-ink-foreground">
                  {s.code}
                </span>
              </div>
              <div className="flex flex-1 flex-col gap-4 p-6">
                <h3 className="text-xl font-bold">{s.title}</h3>
                <p className="leading-relaxed text-muted-foreground">{s.body}</p>
                <ul className="flex flex-wrap gap-2">
                  {s.deliverables.map((d) => (
                    <li
                      key={d}
                      className="rounded border border-border px-2 py-1 font-mono text-[11px] text-muted-foreground"
                    >
                      {d}
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/guides?category=${encodeURIComponent(s.title)}`}
                  className="mt-auto inline-flex items-center gap-1 pt-2 text-sm font-semibold text-primary"
                >
                  {s.guides} field guides
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
