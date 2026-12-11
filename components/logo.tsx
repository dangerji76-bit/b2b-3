import { cn } from '@/lib/utils'

export function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <svg
        viewBox="0 0 32 32"
        className="size-8"
        aria-hidden="true"
        fill="none"
      >
        <rect
          x="0.5"
          y="0.5"
          width="31"
          height="31"
          rx="6"
          className={inverted ? 'fill-ink-foreground' : 'fill-ink'}
        />
        <circle cx="10" cy="10" r="2.5" className="fill-primary" />
        <circle cx="22" cy="10" r="2.5" className="fill-teal" />
        <circle cx="16" cy="22" r="2.5" className="fill-primary" />
        <path
          d="M10 10 L22 10 M10 10 L16 22 M22 10 L16 22"
          strokeWidth="1.4"
          className={inverted ? 'stroke-ink' : 'stroke-ink-muted'}
        />
      </svg>
      <span
        className={cn(
          'text-[15px] font-bold tracking-tight',
          inverted ? 'text-ink-foreground' : 'text-foreground',
        )}
      >
        Easy IT Setup
        <span className="ml-1.5 hidden font-mono text-[10px] font-medium uppercase tracking-widest text-muted-foreground sm:inline">
          B2B
        </span>
      </span>
    </span>
  )
}
