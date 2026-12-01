'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { cn } from '@/lib/utils'

const REVIEWS = [
  {
    quote:
      'I got a haircut here recently and I honestly loved the whole experience. The stylist really listened to what I wanted and gave me a look that suits my face perfectly. Clean, comfortable, and the staff were super friendly.',
    name: 'Mansi Khare',
    initials: 'MK',
    when: '6 months ago',
  },
  {
    quote:
      'Good quality service and lovable staff. Good place for regular grooming and styling. Very reasonable rate for haircut and other beauty services.',
    name: 'Prithvesh Agarwal',
    initials: 'PA',
    when: '8 months ago',
  },
  {
    quote:
      'Booked my bridal makeup with Saty’s and it was flawless from start to finish. The look lasted all night and photographed beautifully.',
    name: 'Shreya Tiwari',
    initials: 'ST',
    when: '1 year ago',
  },
  {
    quote:
      'The organic hair spa is pure bliss. Ambience is premium, everything is hygienic and the team is very professional.',
    name: 'Ankit Srivastava',
    initials: 'AS',
    when: '3 months ago',
  },
  {
    quote: 'Best keratin treatment I have had in Prayagraj. My hair feels silky and manageable even weeks later.',
    name: 'Neha Verma',
    initials: 'NV',
    when: '2 months ago',
  },
]

export function Testimonials() {
  const [index, setIndex] = useState(0)
  const review = REVIEWS[index]
  const go = (dir: number) => setIndex((i) => (i + dir + REVIEWS.length) % REVIEWS.length)

  return (
    <section id="reviews" aria-labelledby="reviews-title" className="border-y border-border bg-card/40 py-24 md:py-32">
      <div className="mx-auto max-w-4xl px-5 text-center md:px-8">
        <SectionHeading id="reviews-title" eyebrow="Guest Love" title="What Our Guests" accent="Say" align="center" />

        <div className="mt-8 inline-flex items-center gap-4 rounded-full border border-border bg-background/60 px-5 py-2.5">
          <span className="font-serif text-3xl text-gold-soft">4.7</span>
          <span className="text-left">
            <span className="flex gap-0.5" aria-label="4.7 out of 5 stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-3 fill-gold text-gold" aria-hidden="true" />
              ))}
            </span>
            <span className="text-[11px] text-muted-foreground">295+ Google Reviews</span>
          </span>
        </div>

        <figure className="mt-12 min-h-[220px]" aria-live="polite">
          <blockquote
            key={index}
            className="animate-in fade-in slide-in-from-bottom-2 font-serif text-xl italic leading-relaxed text-foreground/80 duration-500 md:text-3xl"
          >
            {`“${review.quote}”`}
          </blockquote>
          <figcaption className="mt-8 flex items-center justify-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-full bg-gold/15 text-xs font-semibold text-gold">
              {review.initials}
            </span>
            <span className="text-left">
              <span className="block text-sm font-medium">{review.name}</span>
              <span className="block text-xs text-muted-foreground">{review.when}</span>
            </span>
          </figcaption>
        </figure>

        <div className="mt-10 flex items-center justify-center gap-5">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous review"
            className="flex size-10 items-center justify-center rounded-full border border-border transition-colors hover:border-gold hover:text-gold"
          >
            <ChevronLeft className="size-4" />
          </button>
          <div className="flex gap-2">
            {REVIEWS.map((r, i) => (
              <button
                key={r.name}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show review ${i + 1}`}
                aria-current={i === index}
                className={cn(
                  'h-1.5 rounded-full transition-all',
                  i === index ? 'w-6 bg-gold' : 'w-1.5 bg-foreground/30 hover:bg-foreground/60',
                )}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next review"
            className="flex size-10 items-center justify-center rounded-full border border-border transition-colors hover:border-gold hover:text-gold"
          >
            <ChevronRight className="size-4" />
          </button>
        </div>
      </div>
    </section>
  )
}
