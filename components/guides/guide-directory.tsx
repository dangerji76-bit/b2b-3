'use client'

import { useMemo, useState } from 'react'
import { ChevronDown, Search } from 'lucide-react'
import { cn } from '@/lib/utils'
import {
  guideCategories,
  guides,
  type GuideCategory,
  type GuideScope,
} from '@/lib/guides'

type CategoryFilter = GuideCategory | 'All'
type ScopeFilter = GuideScope | 'All'

export function GuideDirectory({ initialCategory }: { initialCategory: CategoryFilter }) {
  const [category, setCategory] = useState<CategoryFilter>(initialCategory)
  const [scope, setScope] = useState<ScopeFilter>('All')
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return guides.filter(
      (g) =>
        (category === 'All' || g.category === category) &&
        (scope === 'All' || g.scope === scope) &&
        (!q || g.title.toLowerCase().includes(q) || g.summary.toLowerCase().includes(q)),
    )
  }, [category, scope, query])

  const counts = useMemo(
    () =>
      Object.fromEntries(
        guideCategories.map((c) => [c, guides.filter((g) => g.category === c).length]),
      ) as Record<GuideCategory, number>,
    [],
  )

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <aside className="flex flex-col gap-6 lg:col-span-3">
        <div className="relative">
          <label htmlFor="guide-search" className="sr-only">
            Search guides
          </label>
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <input
            id="guide-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search guides"
            className="h-11 w-full rounded-md border border-input bg-card pl-9 pr-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
        </div>

        <fieldset className="flex flex-col gap-1">
          <legend className="mb-2 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
            System
          </legend>
          {(['All', ...guideCategories] as CategoryFilter[]).map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
              className={cn(
                'flex items-center justify-between rounded-md px-3 py-2 text-left text-sm font-medium transition-colors',
                category === c ? 'bg-ink text-ink-foreground' : 'text-muted-foreground hover:bg-muted hover:text-foreground',
              )}
            >
              {c}
              <span className="font-mono text-xs opacity-70">
                {c === 'All' ? guides.length : counts[c]}
              </span>
            </button>
          ))}
        </fieldset>

        <fieldset className="flex flex-col gap-1">
          <legend className="mb-2 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
            Affected scope
          </legend>
          {(['All', 'Single desk', 'Whole office'] as ScopeFilter[]).map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={scope === s}
              onClick={() => setScope(s)}
              className={cn(
                'rounded-md px-3 py-2 text-left text-sm font-medium transition-colors',
                scope === s ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-muted hover:text-foreground',
              )}
            >
              {s}
            </button>
          ))}
        </fieldset>
      </aside>

      <div className="lg:col-span-9">
        <p className="mb-4 font-mono text-xs text-muted-foreground" aria-live="polite">
          {filtered.length} of {guides.length} guides
        </p>
        {filtered.length === 0 ? (
          <div className="rounded-lg border border-dashed border-border p-10 text-center text-muted-foreground">
            No guides match those filters.
          </div>
        ) : (
          <ul className="grid gap-4 md:grid-cols-2">
            {filtered.map((g) => (
              <li key={g.id}>
                <details className="group h-full rounded-lg border border-border bg-card transition-colors open:border-primary/50">
                  <summary className="flex cursor-pointer list-none flex-col gap-3 p-5 [&::-webkit-details-marker]:hidden">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                      <span className="rounded bg-ink px-2 py-0.5 text-ink-foreground">{g.category}</span>
                      <span
                        className={cn(
                          'rounded px-2 py-0.5',
                          g.scope === 'Single desk' ? 'bg-accent text-accent-foreground' : 'bg-secondary text-primary',
                        )}
                      >
                        {g.scope}
                      </span>
                      <span className="text-muted-foreground">
                        {g.level} · {g.minutes} min
                      </span>
                    </div>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-pretty font-bold leading-snug">{g.title}</h3>
                      <ChevronDown className="mt-0.5 size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" aria-hidden="true" />
                    </div>
                    <p className="text-sm leading-relaxed text-muted-foreground">{g.summary}</p>
                  </summary>
                  <div className="border-t border-border px-5 pb-5 pt-4">
                    <p className="mb-2 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                      Key checks
                    </p>
                    <ol className="flex flex-col gap-2 text-sm">
                      {g.checks.map((c, i) => (
                        <li key={c} className="flex gap-3">
                          <span className="font-mono text-xs text-primary">{i + 1}.</span>
                          <span className="leading-relaxed">{c}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </details>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
