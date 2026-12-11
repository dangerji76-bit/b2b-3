'use server'

export type EnquiryState =
  | { status: 'idle' }
  | { status: 'error'; errors: Partial<Record<string, string>>; message: string }
  | { status: 'success'; reference: string }

const regions = ['India', 'United States'] as const
const modes = ['Remote', 'India On-Site Visit', 'US Remote + Field Partner'] as const
const systems = ['Office Networks', 'Business Printers', 'Commercial Cameras', 'Multiple systems'] as const

const freeMail = /@(gmail|yahoo|hotmail|outlook|live|aol|icloud|proton(mail)?|rediffmail)\./i

export async function submitEnquiry(
  _prev: EnquiryState,
  formData: FormData,
): Promise<EnquiryState> {
  const str = (k: string) => String(formData.get(k) ?? '').trim()
  const company = str('company')
  const email = str('email')
  const region = str('region')
  const mode = str('mode')
  const system = str('system')
  const notes = str('notes')
  const errors: Record<string, string> = {}

  if (company.length < 2 || company.length > 120) errors.company = 'Enter your registered company name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 160) {
    errors.email = 'Enter a valid work email address.'
  } else if (freeMail.test(email)) {
    errors.email = 'Please use your company email domain — we work with businesses only.'
  }
  if (!regions.includes(region as (typeof regions)[number])) errors.region = 'Select a region.'
  if (!modes.includes(mode as (typeof modes)[number])) errors.mode = 'Select a service mode.'
  if (!systems.includes(system as (typeof systems)[number])) errors.system = 'Select the affected system.'
  if (region === 'India' && mode === 'US Remote + Field Partner') errors.mode = 'Field partner mode applies to US offices.'
  if (region === 'United States' && mode === 'India On-Site Visit') errors.mode = 'On-site visits are available for India offices only.'
  if (notes.length < 20 || notes.length > 2000) errors.notes = 'Describe the scope in 20–2000 characters.'
  if (formData.get('consentPrivacy') !== 'on') errors.consentPrivacy = 'Required to process your enquiry.'
  if (formData.get('consentB2B') !== 'on') errors.consentB2B = 'Required — we serve businesses only.'
  if (formData.get('consentNoAccess') !== 'on') errors.consentNoAccess = 'Required acknowledgement.'

  if (Object.keys(errors).length) {
    return { status: 'error', errors, message: 'Please correct the highlighted fields.' }
  }

  const reference = `EIS-${Date.now().toString(36).toUpperCase().slice(-6)}`
  return { status: 'success', reference }
}
