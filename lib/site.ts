export const site = {
  name: 'Easy IT Setup',
  domain: 'easyitsetup.com',
  url: 'https://easyitsetup.com',
  tagline: 'B2B workplace infrastructure, scoped and documented.',
  hq: 'Bengaluru, Karnataka, India',
  emails: {
    enquiries: 'enquiries@easyitsetup.com',
    privacy: 'privacy@easyitsetup.com',
    legal: 'legal@easyitsetup.com',
    security: 'security@easyitsetup.com',
    accessibility: 'accessibility@easyitsetup.com',
  },
  hours: {
    india: 'Mon–Sat, 09:30–18:30 IST',
    us: 'Mon–Fri, overlapping 08:00–11:00 ET / 05:00–08:00 PT',
  },
  lastUpdated: '1 December 2026',
} as const

export const nav = [
  { href: '/', label: 'Overview' },
  { href: '/guides', label: 'Field Guides' },
  { href: '/process', label: 'Review Process' },
  { href: '/about', label: 'The Business' },
  { href: '/policies', label: 'Policies' },
] as const

export const oemList =
  'HP, Canon, Epson, Brother, Cisco, Ubiquiti, Hikvision, Dahua, Microsoft'

export const independenceStatement = `Easy IT Setup is an independent B2B service provider. We are not affiliated with, endorsed by, sponsored by, or an authorised service centre for ${oemList}, or any other original equipment manufacturer (OEM) or software publisher. Product and brand names, where mentioned for compatibility, belong to their respective owners.`
