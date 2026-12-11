export const processSteps = [
  {
    id: 'intake',
    title: 'Scope Intake',
    summary:
      'You submit a structured enquiry. We reply by email with clarifying questions, confirm region and delivery mode, and issue a written Statement of Work with fixed price and deliverables.',
    gate: 'Gate → Signed SOW and named authorised contact',
    outputs: ['Scope questionnaire', 'Statement of Work', 'Fixed quote'],
    details: [
      'Business identity and authorised contact confirmed',
      'Affected systems and number of sites captured',
      'Delivery mode agreed: remote, India on-site, or US remote + field partner',
      'No payment requested before scope is agreed',
    ],
    image: '/images/office-india.png',
    imageAlt: 'Commercial office where a scope intake would begin',
  },
  {
    id: 'review',
    title: 'Authorised Remote / On-Site Review',
    summary:
      'With a signed Remote Access Authorisation (or a scheduled India visit), we review the current state — topology, configuration, cabling, power, and documentation gaps.',
    gate: 'Gate → Findings report and proposed change plan',
    outputs: ['Current-state diagram', 'Findings report', 'Change plan'],
    details: [
      'Remote sessions are client-hosted, time-boxed, and logged',
      'India on-site visits cover surveys, comms rooms, and camera placement',
      'Read-only first: nothing is changed during review',
      'Risks ranked by business impact, not by upsell',
    ],
    image: '/images/engineers-review.png',
    imageAlt: 'Two engineers reviewing a network topology diagram on a monitor',
  },
  {
    id: 'execution',
    title: 'Change-Controlled Execution',
    summary:
      'Each change is executed in an agreed window against the approved plan, with a rollback step for every item and your representative able to observe or stop the session.',
    gate: 'Gate → Every change verified and logged',
    outputs: ['Change log', 'Before/after exports', 'Rollback notes'],
    details: [
      'Configuration backed up before every change',
      'Out-of-scope items raised as written change requests',
      'US physical tasks only via approved field partner visits',
      'Session summary emailed within one business day',
    ],
    image: '/images/cabling.png',
    imageAlt: 'Technician terminating structured ethernet cable into a patch panel',
  },
  {
    id: 'handover',
    title: 'Handover & Documentation',
    summary:
      'You receive a complete handover pack and confirm credential revocation. We retain no administrative access, and you are free to maintain the environment yourself or with anyone else.',
    gate: 'Gate → Signed handover and access revoked',
    outputs: ['As-built diagram', 'Config exports', 'Admin runbook'],
    details: [
      'As-built topology, IP plan, and port maps',
      'Credentials returned and temporary access revoked',
      '30-day configuration warranty',
      'Optional advisory retainer — never required',
    ],
    image: '/images/server-rack.png',
    imageAlt: 'Documented, neatly cabled server rack after handover',
  },
]
