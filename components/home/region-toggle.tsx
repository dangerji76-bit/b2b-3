'use client'

import { cn } from '@/lib/utils'
import { regionScope, type Region } from '@/lib/regions'

export function RegionToggle({
  value,
  onChange,
  tone = 'light',
}: {
  value: Region
  onChange: (r: Region) => void
  tone?: 'light' | 'dark'
}) {
  const dark = tone === 'dark'
  return (
    <div
      role="radiogroup"
      aria-label="Service region"
      className={cn(
        'inline-flex w-fit rounded-lg border p-1',
        dark ? 'border-ink-border bg-ink' : 'border-border bg-card',
      )}
    >
      {(Object.keys(regionScope) as Region[]).map((r) => {
        const active = r === value
        return (
          <button
            key={r}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(r)}
            className={cn(
              'flex items-center gap-2 rounded-md px-4 py-2 text-sm font-semibold transition-colors',
              active
                ? 'bg-primary text-primary-foreground'
                : dark
                  ? 'text-ink-muted hover:text-ink-foreground'
                  : 'text-muted-foreground hover:text-foreground',
            )}
          >
            <span className="font-mono text-[11px] tracking-widest">
              {regionScope[r].short}
            </span>
            {regionScope[r].label}
          </button>
        )
      })}
    </div>
  )
}
