import { Reveal } from '@/components/reveal'
import { cn } from '@/lib/utils'

const reviews = [
  {
    quote:
      'We had three floors on one flat network with cameras and guest Wi-Fi mixed in. They delivered a VLAN plan, rebuilt the firewall rules over two weekend windows, and left us a diagram our own team actually uses.',
    name: 'Head of Administration',
    company: 'Architecture practice, 85 staff',
    location: 'Pune, Maharashtra',
    system: 'Office Networks',
    mode: 'India On-Site',
  },
  {
    quote:
      'Our scan-to-email had been broken since our mail provider dropped basic auth. They walked our office manager through authenticated SMTP on all six devices in a single remote session.',
    name: 'Operations Manager',
    company: 'Accounting firm, 22 staff',
    location: 'Columbus, Ohio',
    system: 'Business Printers',
    mode: 'US Remote',
  },
  {
    quote:
      'The PoE budget sheet alone saved us from buying the wrong switch. Cameras now sit on their own network and remote viewing goes through VPN instead of open ports.',
    name: 'Facilities Lead',
    company: 'Logistics warehouse & office',
    location: 'Chennai, Tamil Nadu',
    system: 'Commercial Cameras',
    mode: 'India On-Site',
  },
  {
    quote:
      'Clear SOW, clear price, and they told us honestly which parts needed a local technician. The field partner they coordinated mounted the access points while their engineer configured everything remotely.',
    name: 'IT Coordinator',
    company: 'Dental group, 3 clinics',
    location: 'Austin, Texas',
    system: 'Office Networks',
    mode: 'US Remote + Field Partner',
  },
  {
    quote:
      'We consolidated 14 desk printers into four managed devices with secure release. The handover runbook means new joiners are printing on day one without calling anyone.',
    name: 'Finance Controller',
    company: 'Pharma distributor, 120 staff',
    location: 'Hyderabad, Telangana',
    system: 'Business Printers',
    mode: 'India On-Site + Remote',
  },
  {
    quote:
      'They reviewed our firewall rules and found two forgotten port-forwards from a previous vendor. Everything was documented and approved before a single change was made.',
    name: 'Managing Partner',
    company: 'Law office, 18 staff',
    location: 'Newark, New Jersey',
    system: 'Office Networks',
    mode: 'US Remote',
  },
]

const modeClass = (mode: string) =>
  mode.startsWith('India')
    ? 'bg-accent text-accent-foreground'
    : 'bg-secondary text-primary'

export function Testimonials() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-7xl px-4 py-20 md:px-6">
        <Reveal className="flex max-w-2xl flex-col gap-3">
          <p data-reveal className="font-mono text-xs uppercase tracking-widest text-teal">
            Client reviews
          </p>
          <h2 data-reveal className="text-balance text-3xl font-bold tracking-tight md:text-4xl">
            What operations and IT leads say after handover.
          </h2>
          <p data-reveal className="leading-relaxed text-muted-foreground">
            Reviews are shared with permission. Client names are withheld at
            their request; roles and locations are accurate.
          </p>
        </Reveal>

        <Reveal as="ul" className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r) => (
            <li key={r.quote} data-reveal>
              <figure className="flex h-full flex-col gap-5 rounded-lg border border-border bg-card p-6">
                <div className="flex flex-wrap gap-2">
                  <span className="rounded border border-border px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
                    {r.system}
                  </span>
                  <span className={cn('rounded px-2 py-0.5 font-mono text-[11px]', modeClass(r.mode))}>
                    {r.mode}
                  </span>
                </div>
                <blockquote className="flex-1 text-pretty leading-relaxed">
                  {`“${r.quote}”`}
                </blockquote>
                <figcaption className="border-t border-border pt-4">
                  <p className="font-semibold">{r.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {r.company} · {r.location}
                  </p>
                </figcaption>
              </figure>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
