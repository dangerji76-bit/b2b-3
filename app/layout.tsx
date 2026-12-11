import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Plus_Jakarta_Sans, IBM_Plex_Mono } from 'next/font/google'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import './globals.css'

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
})
const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-plex-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://easyitsetup.com'),
  title: {
    default: 'Easy IT Setup — B2B Workplace Infrastructure Setup | India & USA',
    template: '%s | Easy IT Setup',
  },
  description:
    'Independent B2B consultancy for commercial office network architecture, business print fleet configuration, and PoE camera deployment. On-site in India, remote-first for the United States.',
  keywords: [
    'B2B IT infrastructure setup',
    'office network architecture',
    'business print fleet configuration',
    'commercial PoE camera deployment',
    'India',
    'United States',
  ],
  generator: 'v0.app',
  openGraph: {
    title: 'Easy IT Setup — B2B Workplace Infrastructure',
    description:
      'Office networks, business print fleets, and commercial camera systems — scoped, change-controlled, and documented.',
    url: 'https://easyitsetup.com',
    siteName: 'Easy IT Setup',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#0F172A',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${plexMono.variable} bg-background`}
    >
      <body className="min-h-dvh antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
