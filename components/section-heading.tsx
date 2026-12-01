import { cn } from '@/lib/utils'

export function SectionHeading({
  eyebrow,
  title,
  accent,
  description,
  align = 'left',
  id,
}: {
  eyebrow: string
  title: string
  accent: string
  description?: string
  align?: 'left' | 'center'
  id?: string
}) {
  return (
    <div className={cn('max-w-2xl', align === 'center' && 'mx-auto text-center')}>
      <p
        className={cn(
          'flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.35em] text-gold',
          align === 'center' && 'justify-center',
        )}
      >
        <span className="h-px w-8 bg-gold/60" aria-hidden="true" />
        {eyebrow}
        {align === 'center' && <span className="h-px w-8 bg-gold/60" aria-hidden="true" />}
      </p>
      <h2 id={id} className="mt-4 font-serif text-4xl leading-tight text-balance md:text-5xl lg:text-6xl">
        {title} <em className="text-gold-gradient font-normal italic">{accent}</em>
      </h2>
      {description && (
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">{description}</p>
      )}
    </div>
  )
}
