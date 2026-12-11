import { oemList, site } from '@/lib/site'

export type PolicySection = {
  heading: string
  paragraphs?: string[]
  list?: string[]
}

export type PolicyGroup =
  | 'Privacy & Data'
  | 'Service & Commercial'
  | 'Transparency & Trust'

export type Policy = {
  slug: string
  number: number
  title: string
  group: PolicyGroup
  summary: string
  sections: PolicySection[]
}

const e = site.emails

export const policies: Policy[] = [
  {
    slug: 'privacy-policy',
    number: 1,
    title: 'Privacy Policy',
    group: 'Privacy & Data',
    summary:
      'How we collect, use, store, and protect business contact and infrastructure data, aligned with India’s DPDP Act 2023, the EU/UK GDPR, and the California CCPA/CPRA.',
    sections: [
      {
        heading: 'Who we are',
        paragraphs: [
          `${site.name} (“we”, “us”) is an independent B2B workplace infrastructure consultancy headquartered in ${site.hq}. For the purposes of India’s Digital Personal Data Protection Act, 2023 (“DPDP Act”) we act as a Data Fiduciary for enquiry and account data, and as a Data Processor for any personal data we encounter inside a client’s systems while performing contracted work. Under the GDPR we are a controller for website and enquiry data and a processor for client-system data. Under the CCPA/CPRA we act as a “service provider” for client-system data.`,
        ],
      },
      {
        heading: 'Data we collect',
        list: [
          'Business contact data: name, job title, company name, work email, work phone (optional), region, and city/state.',
          'Engagement data: the scope notes you submit, affected systems, site addresses for India on-site visits, and project correspondence.',
          'Infrastructure metadata: device models, IP addressing plans, VLAN layouts, printer queue configurations, and camera/NVR settings strictly necessary to deliver the agreed scope.',
          'Website data: essential cookies and, only with consent, aggregated analytics (see the Cookie & Tracking Policy).',
          'Billing data: billing entity, GSTIN or US tax identifiers, and invoice records. Card data is handled by our payment processor and never stored by us.',
        ],
      },
      {
        heading: 'Data we do not collect',
        paragraphs: [
          'We do not intentionally collect sensitive personal data, consumer data, children’s data, or the contents of your business documents, emails, or camera recordings. Where incidental access is unavoidable during authorised work, we do not copy, retain, or review that content beyond what is required to complete the task.',
        ],
      },
      {
        heading: 'Purposes and lawful bases',
        list: [
          'Responding to business enquiries — legitimate interest (GDPR Art. 6(1)(f)); consent or legitimate use under DPDP Act s.7.',
          'Delivering contracted services — performance of contract (GDPR Art. 6(1)(b)).',
          'Invoicing, tax, and statutory record-keeping — legal obligation (GDPR Art. 6(1)(c); Indian GST and Companies Act requirements).',
          'Security of our systems and fraud prevention — legitimate interest.',
          'Optional service updates by email — consent, which you may withdraw at any time.',
        ],
      },
      {
        heading: 'Retention',
        list: [
          'Unconverted enquiries: deleted 12 months after last contact.',
          'Project documentation and handover packs: retained for the contract term plus 3 years, unless you request earlier deletion.',
          'Remote session logs: 180 days.',
          'Financial records: 8 years, as required by Indian tax law.',
        ],
      },
      {
        heading: 'International transfers',
        paragraphs: [
          'Our engineering team is based in India. If you are located in the United States, EU, or UK, your business contact data and infrastructure metadata will be processed in India. For EU/UK clients we rely on the European Commission’s Standard Contractual Clauses (and the UK Addendum) incorporated into our Data Processing Addendum. Transfers out of India comply with any restrictions notified by the Government of India under DPDP Act s.16.',
        ],
      },
      {
        heading: 'Your rights',
        paragraphs: [
          'Depending on your jurisdiction you may have the right to access, correct, complete, update, or erase your personal data; to withdraw consent; to nominate another individual (DPDP Act); to object to or restrict processing and to data portability (GDPR); and to know, delete, correct, and opt out of the “sale” or “sharing” of personal information (CCPA/CPRA). We do not sell or share personal information for cross-context behavioural advertising. See the Privacy Requests Policy for how to exercise these rights.',
        ],
      },
      {
        heading: 'Grievance Officer and contact',
        paragraphs: [
          `Our Grievance Officer under the DPDP Act and Information Technology Act, 2000 can be contacted at ${e.privacy}. We acknowledge grievances within 72 hours and aim to resolve them within 30 days. You may also lodge a complaint with the Data Protection Board of India, your EU/UK supervisory authority, or the California Privacy Protection Agency.`,
        ],
      },
    ],
  },
  {
    slug: 'cookie-policy',
    number: 2,
    title: 'Cookie & Tracking Policy',
    group: 'Privacy & Data',
    summary:
      'The small set of cookies and similar technologies used on easyitsetup.com, why they are used, and how to control them.',
    sections: [
      {
        heading: 'Our approach',
        paragraphs: [
          'We keep tracking to a minimum. The site works fully with only strictly necessary cookies. We do not use advertising cookies, cross-site tracking pixels, session-replay tools, or fingerprinting.',
        ],
      },
      {
        heading: 'Categories we use',
        list: [
          'Strictly necessary — security tokens for the enquiry form and load balancing. These cannot be disabled because the site will not function without them.',
          'Privacy-friendly analytics — aggregated, cookieless page-view counts that do not identify individual visitors and are not combined with other data.',
          'Preferences — remembers choices such as your selected region (India / United States) on this device only.',
        ],
      },
      {
        heading: 'Advertising measurement',
        paragraphs: [
          'If we run search advertising, we may measure whether an enquiry originated from an advertisement. This is done only with your consent where required by law, uses no cross-site profiling, and is never used to build audiences from your browsing.',
        ],
      },
      {
        heading: 'Managing cookies',
        paragraphs: [
          'You can block or delete cookies in your browser settings. Blocking strictly necessary cookies may prevent the enquiry form from submitting. We honour the Global Privacy Control (GPC) signal as a valid opt-out for California residents.',
        ],
      },
      {
        heading: 'Changes',
        paragraphs: [
          'We will update this policy before introducing any new category of cookie, and the “last reviewed” date in the footer will change accordingly.',
        ],
      },
    ],
  },
  {
    slug: 'terms-and-conditions',
    number: 3,
    title: 'Terms & Conditions',
    group: 'Service & Commercial',
    summary:
      'The terms governing your use of easyitsetup.com and its published Field Guides.',
    sections: [
      {
        heading: 'Acceptance',
        paragraphs: [
          'By using this website you agree to these Terms. If you are using the website on behalf of an organisation, you confirm you have authority to bind that organisation. Commercial engagements are governed separately by the Business Service Terms and a signed Statement of Work.',
        ],
      },
      {
        heading: 'Business audience',
        paragraphs: [
          'This website and our services are intended for commercial organisations — companies, partnerships, professional practices, and institutions. We do not provide consumer or household technical support.',
        ],
      },
      {
        heading: 'Field Guides and content',
        paragraphs: [
          'Field Guides are general reference material for qualified IT staff and office administrators. They are not a substitute for a scoped review of your environment. Apply any change only within your own change-control process and with appropriate backups. We are not liable for outcomes of changes made without our engagement.',
        ],
      },
      {
        heading: 'Acceptable use',
        list: [
          'Do not attempt to probe, scan, or test the vulnerability of this website without written permission.',
          'Do not submit enquiries using false identity or on behalf of an organisation you do not represent.',
          'Do not scrape or republish content in bulk without attribution and permission.',
        ],
      },
      {
        heading: 'Intellectual property',
        paragraphs: [
          'Site content, Field Guides, diagrams, and templates are owned by Easy IT Setup. Third-party product names are used only nominatively to describe compatibility and remain the property of their owners.',
        ],
      },
      {
        heading: 'Liability and governing law',
        paragraphs: [
          'The website is provided “as is”. To the maximum extent permitted by law, we exclude implied warranties relating to website content. These Terms are governed by the laws of India, and the courts of Bengaluru, Karnataka have exclusive jurisdiction, without prejudice to any mandatory consumer or statutory rights that cannot be excluded.',
        ],
      },
    ],
  },
  {
    slug: 'business-service-terms',
    number: 4,
    title: 'Business Service Terms',
    group: 'Service & Commercial',
    summary:
      'The commercial terms that apply to every engagement, together with the signed Statement of Work (SOW).',
    sections: [
      {
        heading: 'Order of precedence',
        paragraphs: [
          'Each engagement is defined by a written Statement of Work (SOW) describing scope, region, delivery mode, deliverables, schedule, and fees. If there is a conflict, the SOW prevails over these Business Service Terms, which prevail over the website Terms & Conditions.',
        ],
      },
      {
        heading: 'Scope of services',
        list: [
          'Office network architecture: LAN/Wi-Fi design, VLAN segmentation, firewall and router configuration, structured cabling plans.',
          'Business print fleet configuration: print server and queue design, driver deployment, scan-to-folder/email workflows, secure release.',
          'Commercial camera and PoE deployment: camera placement plans, PoE power budgets, NVR configuration, retention settings, and network isolation.',
        ],
      },
      {
        heading: 'Delivery modes',
        list: [
          'India: on-site physical engineering visits across serviced business hubs, plus remote configuration.',
          'United States: remote review, architecture, and guided configuration delivered by our India engineering team. Where physical work (cabling, mounting, hands-on hardware) is required, we may coordinate a vetted local third-party field technician under a separate written approval — see the Subprocessor & Third-Party Field Partner Disclosure.',
        ],
      },
      {
        heading: 'Client responsibilities',
        list: [
          'Provide accurate scope information and a named authorised contact.',
          'Hold valid licences, warranties, and vendor support contracts for your hardware and software.',
          'Maintain current backups before any change window.',
          'Sign a Remote Access Authorisation before any remote session.',
        ],
      },
      {
        heading: 'Change control',
        paragraphs: [
          'All configuration changes are listed in a change plan approved by your authorised contact before execution. Out-of-scope work requires a written change request and revised estimate.',
        ],
      },
      {
        heading: 'Warranty and limitation of liability',
        paragraphs: [
          'We warrant that services will be performed with reasonable skill and care consistent with industry practice. Configuration defects reported within 30 days of handover are corrected at no additional charge. Our aggregate liability under any SOW is limited to the fees paid under that SOW in the 12 months preceding the claim. Neither party is liable for indirect or consequential loss, including loss of data or profit, except where such limitation is prohibited by law.',
        ],
      },
      {
        heading: 'Confidentiality',
        paragraphs: [
          'Each party will protect the other’s confidential information with at least reasonable care and use it only to perform the engagement. Network diagrams, credentials, and configuration exports are always treated as confidential.',
        ],
      },
    ],
  },
  {
    slug: 'remote-access-authorisation',
    number: 5,
    title: 'Remote Access Authorisation',
    group: 'Service & Commercial',
    summary:
      'The conditions under which our engineers may connect to your systems remotely — always client-initiated, scoped, and logged.',
    sections: [
      {
        heading: 'Principle',
        paragraphs: [
          'We never request remote access through unsolicited calls, pop-ups, or messages. Remote access occurs only after a business engagement has been agreed in writing and a named authorised representative has signed this Authorisation for a defined change window.',
        ],
      },
      {
        heading: 'Before a session',
        list: [
          'A signed SOW and change plan are in place.',
          'Your authorised contact confirms the session window, target systems, and engineer name by email.',
          'You choose the access method — your own VPN, a vendor-neutral remote session tool you control, or a screen-share you host.',
          'Time-limited credentials are created by you and revoked by you at the end of the window.',
        ],
      },
      {
        heading: 'During a session',
        list: [
          'Your representative may observe and end the session at any time.',
          'Engineers access only the systems listed in the change plan.',
          'Business documents, mailboxes, and camera recordings are not opened unless strictly required and explicitly approved.',
        ],
      },
      {
        heading: 'After a session',
        list: [
          'A session summary listing every change made is emailed within one business day.',
          'Session logs are retained for 180 days and then deleted.',
          'We confirm in writing that temporary credentials should be revoked.',
        ],
      },
      {
        heading: 'Verifying our engineers',
        paragraphs: [
          `If anyone contacts you claiming to be from Easy IT Setup and requests access without an existing engagement, do not grant it. Report it to ${e.security}.`,
        ],
      },
    ],
  },
  {
    slug: 'data-processing-addendum',
    number: 6,
    title: 'Data Processing Addendum (DPA)',
    group: 'Privacy & Data',
    summary:
      'Contractual terms governing personal data we process on a client’s behalf, incorporating GDPR Art. 28 requirements, DPDP Act obligations, and CCPA service-provider terms.',
    sections: [
      {
        heading: 'Roles and scope',
        paragraphs: [
          'The client is the controller / Data Fiduciary / business. Easy IT Setup is the processor / Data Processor / service provider. This DPA applies to personal data encountered in client systems during delivery of an SOW, such as directory user names, device hostnames tied to individuals, print logs, and camera system user accounts.',
        ],
      },
      {
        heading: 'Processor obligations',
        list: [
          'Process personal data only on documented instructions from the client.',
          'Ensure engineers are bound by confidentiality obligations.',
          'Implement the technical and organisational measures described in our Security Practices.',
          'Engage subprocessors only as disclosed and with prior notice.',
          'Assist the client in responding to data subject / Data Principal requests.',
          'Notify the client of a personal data breach without undue delay and within 48 hours of becoming aware.',
          'Delete or return all personal data at the end of the engagement, at the client’s choice.',
          'Make available information necessary to demonstrate compliance and allow reasonable audits.',
        ],
      },
      {
        heading: 'CCPA/CPRA service-provider terms',
        paragraphs: [
          'We will not sell or share personal information, retain, use, or disclose it outside the direct business relationship, or combine it with personal information received from other sources, except as permitted by the CCPA. We certify that we understand and will comply with these restrictions.',
        ],
      },
      {
        heading: 'International transfers',
        paragraphs: [
          'Where EU/UK personal data is transferred to India, the EU Standard Contractual Clauses (Module 2 or 3, as applicable) and the UK International Data Transfer Addendum are incorporated by reference.',
        ],
      },
      {
        heading: 'Executing the DPA',
        paragraphs: [
          `A countersigned copy is issued with every SOW. To request it in advance, email ${e.legal}.`,
        ],
      },
    ],
  },
  {
    slug: 'subprocessors-and-field-partners',
    number: 7,
    title: 'Subprocessor & Third-Party Field Partner Disclosure',
    group: 'Privacy & Data',
    summary:
      'The categories of service providers we rely on and how vetted local field technicians are engaged for US physical work.',
    sections: [
      {
        heading: 'Subprocessor categories',
        list: [
          'Cloud email and document storage — business correspondence and project documentation (data hosted in India or the United States).',
          'Website hosting and form handling — enquiry submissions (global edge network).',
          'Payment processing — invoice payments; card data is never stored by us.',
          'Accounting and invoicing software — billing records.',
        ],
        paragraphs: [
          'A current named list is attached to every DPA. We provide at least 15 days’ notice before adding a subprocessor that processes client personal data, during which clients may object.',
        ],
      },
      {
        heading: 'US third-party field partners',
        paragraphs: [
          'Our US service is remote-first. Some tasks — running cable, mounting cameras or access points, or reseating hardware — require physical presence. For those tasks we may coordinate an independent, locally licensed and insured field technician. Field partners are not our employees and are not OEM-authorised service agents unless they separately state so.',
        ],
      },
      {
        heading: 'How field partners are engaged',
        list: [
          'Only with your prior written approval for each visit, naming the partner and the tasks.',
          'Partners are vetted for business registration, general liability insurance, and relevant local licensing.',
          'Partners receive only the information needed for the physical task — typically site address, contact name, and a task sheet.',
          'Partners do not receive remote credentials or administrative passwords.',
          'Partner fees are quoted transparently, either passed through at cost or contracted directly between you and the partner.',
        ],
      },
      {
        heading: 'Current status',
        paragraphs: [
          'Our field partner network is being built market by market. Availability in your city will be confirmed during scope intake; we will never commit to a physical visit we cannot staff.',
        ],
      },
    ],
  },
  {
    slug: 'payment-cancellation-refund',
    number: 8,
    title: 'Payment, Cancellation & Refund Policy',
    group: 'Service & Commercial',
    summary:
      'Transparent, written pricing with no payment ever requested before a scope is agreed.',
    sections: [
      {
        heading: 'Pricing',
        paragraphs: [
          'Every engagement is quoted in writing — INR for India engagements (plus GST) and USD for US engagements — before any work starts. We do not take payment over the phone, by gift card, by cryptocurrency, or to personal accounts.',
        ],
      },
      {
        heading: 'Payment terms',
        list: [
          'Fixed-scope projects: 40% on SOW signature, 60% on handover.',
          'Advisory retainers: billed monthly in advance.',
          'Invoices are payable within 15 days by bank transfer or our secure online payment link.',
          'Third-party field partner fees (US) are itemised separately.',
        ],
      },
      {
        heading: 'Cancellation by client',
        list: [
          'More than 5 business days before a scheduled visit or change window: full refund of any advance, less non-recoverable third-party costs.',
          '2–5 business days before: 50% of the advance for that window is retained.',
          'Less than 2 business days before: the window is chargeable in full, though we will offer one reschedule at no cost.',
        ],
      },
      {
        heading: 'Cancellation by us',
        paragraphs: [
          'If we cannot deliver a scheduled window, you may reschedule or receive a full refund of amounts paid for undelivered work.',
        ],
      },
      {
        heading: 'Refunds',
        paragraphs: [
          'Approved refunds are issued to the original payment method within 10 business days. Disputes about delivered work should be raised in writing within 30 days of handover so we can first remedy any defect under our warranty.',
        ],
      },
    ],
  },
  {
    slug: 'communication-and-marketing',
    number: 9,
    title: 'Communication & Marketing Policy',
    group: 'Transparency & Trust',
    summary:
      'How and when we contact businesses — and the things we will never do.',
    sections: [
      {
        heading: 'How we communicate',
        list: [
          'We respond to enquiries by email to the work address you submitted.',
          'Calls and video meetings are scheduled in advance by mutual agreement.',
          'Project communications are limited to named contacts in your organisation.',
        ],
      },
      {
        heading: 'What we never do',
        list: [
          'Cold-call individuals or businesses claiming a problem has been detected on their devices.',
          'Display warning pop-ups, countdown timers, or fake system alerts.',
          'Ask for remote access, payment, or passwords in an unsolicited message.',
          'Impersonate or imply endorsement by any OEM or software publisher.',
        ],
      },
      {
        heading: 'Marketing email',
        paragraphs: [
          'We send occasional service updates or new Field Guide announcements only to contacts who have opted in. Every message includes our identity, postal location, and a one-click unsubscribe, consistent with the US CAN-SPAM Act, India’s TRAI regulations, and GDPR/PECR. Unsubscribe requests are processed within 5 business days.',
        ],
      },
      {
        heading: 'Advertising',
        paragraphs: [
          'Our advertisements describe B2B infrastructure setup and consultation services accurately, link directly to this website, and never use OEM trademarks in a way that implies affiliation.',
        ],
      },
    ],
  },
  {
    slug: 'independent-provider-disclaimer',
    number: 10,
    title: 'Independent Provider & Trademark Disclaimer',
    group: 'Transparency & Trust',
    summary:
      'A clear statement of our independence from every hardware and software manufacturer.',
    sections: [
      {
        heading: 'Independence',
        paragraphs: [
          `Easy IT Setup is an independent B2B service provider. We are NOT affiliated with, endorsed by, sponsored by, partnered with, or an authorised service centre, reseller, or support channel for ${oemList}, or any other original equipment manufacturer (OEM), software publisher, or internet service provider.`,
        ],
      },
      {
        heading: 'What this means for you',
        list: [
          'We cannot perform warranty repairs, issue RMAs, or provide OEM-authorised support on behalf of any manufacturer.',
          'For warranty claims, firmware defects, or licence entitlements, contact the manufacturer or its authorised partners directly.',
          'Our services may be performed on equipment from many brands; doing so does not void warranties where performed in line with the manufacturer’s published configuration guidance, but you should confirm your own warranty terms.',
        ],
      },
      {
        heading: 'Trademarks',
        paragraphs: [
          'All product names, trademarks, and registered trademarks are the property of their respective owners. Any reference to them on this site or in our documents is nominative — solely to identify compatibility — and does not imply endorsement. We do not display OEM logos.',
        ],
      },
    ],
  },
  {
    slug: 'business-identity-disclosure',
    number: 11,
    title: 'Business Identity & Service Disclosure',
    group: 'Transparency & Trust',
    summary:
      'Who we are, where we operate, and exactly what each region receives.',
    sections: [
      {
        heading: 'Identity',
        list: [
          `Trading name: ${site.name}`,
          `Website: ${site.domain}`,
          `Headquarters: ${site.hq}`,
          `Enquiries: ${e.enquiries}`,
          `Legal & compliance: ${e.legal}`,
          'Company registration, GSTIN, and registered office details appear on every quotation and invoice and are available on request before engagement.',
        ],
      },
      {
        heading: 'Nature of business',
        paragraphs: [
          'Business-to-business consulting and configuration services for commercial workplace infrastructure: office networks, business print fleets, and commercial camera/PoE systems. We do not sell hardware, software licences, or consumer support plans.',
        ],
      },
      {
        heading: 'India service delivery',
        paragraphs: [
          'On-site physical engineering visits are available across serviced business hubs (confirmed during scope intake), complemented by remote configuration.',
        ],
      },
      {
        heading: 'United States service delivery',
        paragraphs: [
          'Remote review, architecture, and guided configuration delivered by our India-based engineering team during published overlap hours. We do not currently operate a US office or employ US field staff. Where physical work is required, we may coordinate a vetted local third-party field technician with your written approval.',
        ],
      },
      {
        heading: 'Operating hours',
        list: [`India: ${site.hours.india}`, `United States overlap: ${site.hours.us}`],
      },
    ],
  },
  {
    slug: 'compliance-and-transparency',
    number: 12,
    title: 'Compliance & Transparency',
    group: 'Transparency & Trust',
    summary:
      'The frameworks we align to and the commitments we make about how we operate.',
    sections: [
      {
        heading: 'Regulatory alignment',
        list: [
          'India: Digital Personal Data Protection Act 2023, Information Technology Act 2000 and associated Rules, CERT-In directions on incident reporting.',
          'European Union / United Kingdom: GDPR and UK GDPR for clients with EU/UK personnel.',
          'United States: CCPA/CPRA (California), CAN-SPAM Act, and applicable state privacy laws.',
          'Advertising: Google Ads policies, including the Third-Party Technical Support policy — we describe ourselves as an independent B2B provider and do not offer consumer tech support.',
        ],
      },
      {
        heading: 'Transparency commitments',
        list: [
          'Written scope and price before work begins.',
          'Change-controlled execution with client approval at every step.',
          'Full handover documentation — diagrams, configuration exports, and credentials returned to the client.',
          'No vendor lock-in: we do not retain administrative access after handover.',
          'Clear disclosure of any third party involved in your engagement.',
        ],
      },
      {
        heading: 'Reporting concerns',
        paragraphs: [
          `If you believe we have fallen short of any commitment, write to ${e.legal}. Concerns are reviewed by a founder and answered within 10 business days.`,
        ],
      },
    ],
  },
  {
    slug: 'security-practices',
    number: 13,
    title: 'Security Practices',
    group: 'Privacy & Data',
    summary:
      'The technical and organisational measures protecting client data and access.',
    sections: [
      {
        heading: 'Access and credentials',
        list: [
          'Client credentials are stored only in an encrypted, access-controlled password vault — never in email or chat.',
          'Multi-factor authentication is enforced on all internal systems.',
          'Least-privilege access: engineers see only the engagements they are assigned to.',
          'Temporary client credentials are requested for each change window and revocation is confirmed afterwards.',
        ],
      },
      {
        heading: 'Devices and network',
        list: [
          'Engineer laptops use full-disk encryption, managed updates, and endpoint protection.',
          'Remote sessions originate from a managed network with logged egress.',
          'Configuration exports are encrypted at rest and in transit.',
        ],
      },
      {
        heading: 'People',
        list: [
          'Background verification for all engineers.',
          'Signed confidentiality agreements.',
          'Annual security and privacy training.',
        ],
      },
      {
        heading: 'Incident response',
        paragraphs: [
          'We maintain a documented incident response plan. Clients are notified of any incident affecting their data within 48 hours of discovery, and reportable incidents are notified to CERT-In within 6 hours as required by Indian law.',
        ],
      },
      {
        heading: 'Responsible disclosure',
        paragraphs: [
          `Security researchers may report vulnerabilities in our website to ${e.security}. Please do not access client data or disrupt services. We acknowledge reports within 3 business days.`,
        ],
      },
    ],
  },
  {
    slug: 'accessibility-statement',
    number: 14,
    title: 'Accessibility Statement',
    group: 'Transparency & Trust',
    summary:
      'Our commitment to an accessible website conforming to WCAG 2.2 Level AA.',
    sections: [
      {
        heading: 'Commitment',
        paragraphs: [
          'We aim for easyitsetup.com to conform to the Web Content Accessibility Guidelines (WCAG) 2.2 at Level AA, and to be usable with screen readers, keyboard-only navigation, and browser zoom up to 200%.',
        ],
      },
      {
        heading: 'Measures taken',
        list: [
          'Semantic HTML landmarks and a skip-to-content link.',
          'Text and interface colour contrast meeting AA ratios.',
          'Descriptive alternative text for meaningful images.',
          'Visible focus indicators on all interactive elements.',
          'Respect for the reduced-motion preference: 3D and scroll animations are minimised when requested.',
          'Form fields with programmatic labels and inline error messages.',
        ],
      },
      {
        heading: 'Known limitations',
        paragraphs: [
          'The interactive 3D network diagram on the home page is decorative; the same information is provided in text alongside it.',
        ],
      },
      {
        heading: 'Feedback',
        paragraphs: [
          `If you encounter a barrier, email ${e.accessibility}. We respond within 5 business days and can provide information in an alternative format.`,
        ],
      },
    ],
  },
  {
    slug: 'privacy-requests',
    number: 15,
    title: 'Privacy Requests Policy',
    group: 'Privacy & Data',
    summary:
      'How to exercise your privacy rights and how we verify and respond to requests.',
    sections: [
      {
        heading: 'How to submit a request',
        paragraphs: [
          `Email ${e.privacy} with the subject line “Privacy Request”, stating the right you wish to exercise (access, correction, deletion, portability, objection, consent withdrawal, nomination, or opt-out). Authorised agents may submit on your behalf with signed written permission.`,
        ],
      },
      {
        heading: 'Verification',
        paragraphs: [
          'We verify requests by confirming control of the email address associated with our records and, where needed, one additional detail from your enquiry or engagement. We do not ask for government identification unless legally necessary.',
        ],
      },
      {
        heading: 'Response times',
        list: [
          'Acknowledgement: within 72 hours.',
          'DPDP Act (India): within 30 days.',
          'GDPR / UK GDPR: within one month, extendable by two months for complex requests with notice.',
          'CCPA/CPRA: within 45 days, extendable by 45 days with notice.',
        ],
      },
      {
        heading: 'Requests about client systems',
        paragraphs: [
          'If your data was processed by us inside your employer’s systems, we act as their processor. We will forward your request to the client organisation and assist them in responding.',
        ],
      },
      {
        heading: 'No discrimination and appeals',
        paragraphs: [
          'Exercising your rights will never affect the service your organisation receives. If we decline a request, we explain why; you may appeal by replying to our decision, and a founder will review the appeal within 30 days.',
        ],
      },
    ],
  },
]

export const policyGroups: PolicyGroup[] = [
  'Privacy & Data',
  'Service & Commercial',
  'Transparency & Trust',
]

export function getPolicy(slug: string) {
  return policies.find((p) => p.slug === slug)
}
