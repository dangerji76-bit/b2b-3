'use client'

import Link from 'next/link'
import { useActionState, useState } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { submitEnquiry, type EnquiryState } from '@/app/enquiry/actions'

const modesByRegion = {
  India: ['Remote', 'India On-Site Visit'],
  'United States': ['Remote', 'US Remote + Field Partner'],
} as const

const systems = ['Office Networks', 'Business Printers', 'Commercial Cameras', 'Multiple systems']

const inputCls =
  'h-11 w-full rounded-md border border-input bg-card px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring aria-[invalid=true]:border-destructive'

function FieldError({ id, msg }: { id: string; msg?: string }) {
  if (!msg) return null
  return (
    <p id={id} className="text-sm text-destructive">
      {msg}
    </p>
  )
}

export function EnquiryForm() {
  const [state, action, pending] = useActionState<EnquiryState, FormData>(submitEnquiry, { status: 'idle' })
  const [region, setRegion] = useState<keyof typeof modesByRegion>('India')
  const errors = state.status === 'error' ? state.errors : {}

  if (state.status === 'success') {
    return (
      <div role="status" className="flex flex-col gap-4 rounded-lg border border-teal/40 bg-accent p-8">
        <CheckCircle2 className="size-8 text-teal" aria-hidden="true" />
        <h2 className="text-2xl font-bold">Enquiry received</h2>
        <p className="leading-relaxed text-muted-foreground">
          Reference <span className="font-mono font-semibold text-foreground">{state.reference}</span>.
          An engineer will reply by email within one business day with
          clarifying questions. We will never call unannounced or ask for remote
          access before a Statement of Work is signed.
        </p>
      </div>
    )
  }

  return (
    <form action={action} noValidate className="flex flex-col gap-6 rounded-lg border border-border bg-card p-6 md:p-8">
      {state.status === 'error' && (
        <p role="alert" className="rounded-md border border-destructive/40 bg-destructive/5 p-3 text-sm text-destructive">
          {state.message}
        </p>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="company" className="text-sm font-semibold">Company name</label>
          <input id="company" name="company" required autoComplete="organization" maxLength={120} className={inputCls}
            aria-invalid={!!errors.company} aria-describedby={errors.company ? 'company-err' : undefined} />
          <FieldError id="company-err" msg={errors.company} />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="email" className="text-sm font-semibold">Work email</label>
          <input id="email" name="email" type="email" required autoComplete="email" maxLength={160} className={inputCls}
            aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-err' : 'email-hint'} />
          {errors.email ? <FieldError id="email-err" msg={errors.email} /> : (
            <p id="email-hint" className="text-xs text-muted-foreground">Company domain required.</p>
          )}
        </div>
      </div>

      <fieldset className="flex flex-col gap-2">
        <legend className="mb-2 text-sm font-semibold">Region</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {(Object.keys(modesByRegion) as (keyof typeof modesByRegion)[]).map((r) => (
            <label key={r} className={cn('flex cursor-pointer items-center gap-3 rounded-md border p-3 text-sm font-medium transition-colors', region === r ? 'border-primary bg-secondary' : 'border-border')}>
              <input type="radio" name="region" value={r} checked={region === r} onChange={() => setRegion(r)} className="accent-primary" />
              {r}
            </label>
          ))}
        </div>
        <FieldError id="region-err" msg={errors.region} />
      </fieldset>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="mode" className="text-sm font-semibold">Service mode</label>
          <select key={region} id="mode" name="mode" required defaultValue="" className={inputCls}
            aria-invalid={!!errors.mode} aria-describedby={errors.mode ? 'mode-err' : undefined}>
            <option value="" disabled>Select…</option>
            {modesByRegion[region].map((m) => <option key={m}>{m}</option>)}
          </select>
          <FieldError id="mode-err" msg={errors.mode} />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="system" className="text-sm font-semibold">Affected system</label>
          <select id="system" name="system" required defaultValue="" className={inputCls}
            aria-invalid={!!errors.system} aria-describedby={errors.system ? 'system-err' : undefined}>
            <option value="" disabled>Select…</option>
            {systems.map((s) => <option key={s}>{s}</option>)}
          </select>
          <FieldError id="system-err" msg={errors.system} />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="notes" className="text-sm font-semibold">Scope notes</label>
        <textarea id="notes" name="notes" required rows={5} maxLength={2000}
          placeholder="Number of sites and users, current equipment, what you want to achieve, and any timing constraints. Please do not include passwords."
          className="w-full rounded-md border border-input bg-card p-3 text-sm leading-relaxed outline-none focus-visible:ring-2 focus-visible:ring-ring aria-[invalid=true]:border-destructive"
          aria-invalid={!!errors.notes} aria-describedby={errors.notes ? 'notes-err' : undefined} />
        <FieldError id="notes-err" msg={errors.notes} />
      </div>

      <fieldset className="flex flex-col gap-3 rounded-md border border-border p-4">
        <legend className="px-1 text-sm font-semibold">Required confirmations</legend>
        {[
          { name: 'consentPrivacy', label: <>I agree to the processing of this information as described in the <Link href="/policies/privacy-policy" className="font-semibold text-primary underline underline-offset-2">Privacy Policy</Link>.</> },
          { name: 'consentB2B', label: <>I am enquiring on behalf of a business and am authorised to do so.</> },
          { name: 'consentNoAccess', label: <>I understand no remote access or payment will be requested before a written Statement of Work, per the <Link href="/policies/remote-access-authorisation" className="font-semibold text-primary underline underline-offset-2">Remote Access Authorisation</Link>.</> },
        ].map((c) => (
          <div key={c.name} className="flex flex-col gap-1">
            <label className="flex gap-3 text-sm leading-relaxed">
              <input type="checkbox" name={c.name} required className="mt-1 size-4 shrink-0 accent-primary"
                aria-invalid={!!errors[c.name]} aria-describedby={errors[c.name] ? `${c.name}-err` : undefined} />
              <span>{c.label}</span>
            </label>
            <FieldError id={`${c.name}-err`} msg={errors[c.name]} />
          </div>
        ))}
        <label className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
          <input type="checkbox" name="consentMarketing" className="mt-1 size-4 shrink-0 accent-primary" />
          <span>Optional: send me occasional infrastructure notes. Unsubscribe anytime.</span>
        </label>
      </fieldset>

      <button type="submit" disabled={pending}
        className="inline-flex h-12 items-center justify-center rounded-md bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60">
        {pending ? 'Submitting…' : 'Submit business enquiry'}
      </button>
    </form>
  )
}
