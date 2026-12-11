export type Region = 'india' | 'us'

export const regionScope: Record<
  Region,
  {
    label: string
    short: string
    headline: string
    delivery: string
    hours: string
    image: string
    imageAlt: string
    capabilities: { label: string; status: 'included' | 'partner' | 'not-offered'; note: string }[]
  }
> = {
  india: {
    label: 'India',
    short: 'IN',
    headline: 'On-site engineering visits plus remote configuration',
    delivery:
      'Our engineers visit your office across serviced business hubs for surveys, cabling verification, rack work, and go-live — then continue remotely for tuning and handover.',
    hours: 'Mon–Sat, 09:30–18:30 IST',
    image: '/images/office-india.png',
    imageAlt: 'Modern open-plan commercial office in India with staff at desks',
    capabilities: [
      { label: 'Remote architecture review', status: 'included', note: 'Diagrams, IP plans, rule reviews' },
      { label: 'Guided remote configuration', status: 'included', note: 'Change-controlled sessions you host' },
      { label: 'On-site site survey', status: 'included', note: 'Wi-Fi, comms room, camera placement' },
      { label: 'Physical cabling & mounting', status: 'included', note: 'By our engineers on scheduled visits' },
      { label: 'Rack & hardware installation', status: 'included', note: 'Client-supplied equipment' },
    ],
  },
  us: {
    label: 'United States',
    short: 'US',
    headline: 'Remote review and guided configuration from our India team',
    delivery:
      'Architecture, configuration, and documentation are delivered remotely during US overlap hours. Physical tasks can be coordinated with a vetted local third-party field technician, only with your written approval.',
    hours: 'Mon–Fri, 08:00–11:00 ET overlap',
    image: '/images/office-us.png',
    imageAlt: 'Modern small-business office in the United States with team at desks',
    capabilities: [
      { label: 'Remote architecture review', status: 'included', note: 'Diagrams, IP plans, rule reviews' },
      { label: 'Guided remote configuration', status: 'included', note: 'Change-controlled sessions you host' },
      { label: 'On-site site survey', status: 'partner', note: 'Via vetted field partner, where available' },
      { label: 'Physical cabling & mounting', status: 'partner', note: 'Via vetted field partner, approved per visit' },
      { label: 'Rack & hardware installation', status: 'partner', note: 'Field partner guided remotely by our team' },
    ],
  },
}
