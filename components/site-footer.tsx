import Link from 'next/link'
import { Logo } from '@/components/logo'
import { independenceStatement, nav, site } from '@/lib/site'
import { policies } from '@/lib/policies'

export function SiteFooter() {
  return (
    <footer className="border-t border-ink-border bg-ink text-ink-muted">
      <div className="mx-auto max-w-7xl px-4 py-14 md:px-6">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-4">
            <Logo inverted />
            <p className="max-w-sm text-sm leading-relaxed">
              Independent B2B consultancy for commercial office networks,
              business print fleets, and PoE camera systems. Headquartered in{' '}
              {site.hq}.
            </p>
            <dl className="grid gap-2 font-mono text-xs">
              <div>
                <dt className="text-ink-foreground">India</dt>
                <dd>On-site visits across business hubs + remote</dd>
              </div>
              <div>
                <dt className="text-ink-foreground">United States</dt>
                <dd>Remote review & guided configuration from India</dd>
              </div>
              <div>
                <dt className="text-ink-foreground">Enquiries</dt>
                <dd>
                  <a
                    className="underline-offset-2 hover:text-ink-foreground hover:underline"
                    href={`mailto:${site.emails.enquiries}`}
                  >
                    {site.emails.enquiries}
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          <nav aria-label="Footer" className="lg:col-span-2">
            <h2 className="mb-3 font-mono text-xs uppercase tracking-widest text-ink-foreground">
              Site
            </h2>
            <ul className="grid gap-2 text-sm">
              {[...nav, { href: '/enquiry', label: 'Business Enquiry' }].map(
                (item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="hover:text-ink-foreground">
                      {item.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <nav aria-label="Policies" className="lg:col-span-6">
            <h2 className="mb-3 font-mono text-xs uppercase tracking-widest text-ink-foreground">
              Policy Library
            </h2>
            <ul className="grid gap-2 text-sm sm:grid-cols-2">
              {policies.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/policies/${p.slug}`}
                    className="hover:text-ink-foreground"
                  >
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-12 rounded-lg border border-ink-border p-5">
          <h2 className="mb-2 font-mono text-xs uppercase tracking-widest text-ink-foreground">
            Independent provider notice
          </h2>
          <p className="text-sm leading-relaxed">{independenceStatement}</p>
          <p className="mt-3 text-sm leading-relaxed">
            We provide commercial infrastructure setup and configuration for
            businesses only. We do not offer consumer technical support, and we
            never initiate unsolicited contact, display warning pop-ups, or
            request remote access without a signed{' '}
            <Link
              href="/policies/remote-access-authorisation"
              className="text-ink-foreground underline underline-offset-2"
            >
              Remote Access Authorisation
            </Link>
            .
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-ink-border pt-6 font-mono text-xs md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. {site.domain}
          </p>
          <p>Policies last reviewed {site.lastUpdated}</p>
        </div>
      </div>
    </footer>
  )
}
