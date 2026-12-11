import Image from 'next/image'

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
}: {
  eyebrow: string
  title: string
  description: string
  image?: string
  imageAlt?: string
}) {
  return (
    <section className="relative overflow-hidden border-b border-ink-border bg-ink text-ink-foreground">
      <div className="grid-lines absolute inset-0 opacity-40" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-16 md:px-6 md:py-20 lg:grid-cols-12 lg:items-center">
        <div className="flex flex-col gap-5 lg:col-span-7">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">
            {eyebrow}
          </p>
          <h1 className="text-balance text-4xl font-bold tracking-tight md:text-5xl">
            {title}
          </h1>
          <p className="max-w-2xl text-pretty text-lg leading-relaxed text-ink-muted">
            {description}
          </p>
        </div>
        {image && (
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-ink-border lg:col-span-5">
            <Image
              src={image}
              alt={imageAlt ?? ''}
              fill
              priority
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
        )}
      </div>
    </section>
  )
}
