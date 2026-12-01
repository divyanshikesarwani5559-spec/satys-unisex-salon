import { MapPin, Phone } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { SITE } from '@/lib/site'

export function Booking() {
  return (
    <section id="booking" aria-labelledby="booking-title" className="px-5 pb-24 pt-12 md:px-8 md:pb-32">
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-gold/30 bg-card px-6 py-16 text-center md:py-24">
        <div
          className="pointer-events-none absolute -top-32 left-1/2 size-96 -translate-x-1/2 rounded-full bg-gold/10 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative">
          <SectionHeading
            id="booking-title"
            eyebrow="Reserve Your Visit"
            title="Let Us Bring Your"
            accent="Beauty Into Light"
            align="center"
            description="Call us directly and our team will find the perfect time for you. Walk-ins welcome; appointments recommended for bridal & spa services."
          />
          <p className="mt-4 text-xs uppercase tracking-[0.25em] text-gold">{SITE.hours}</p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={SITE.phoneHref}
              className="bg-gold-gradient inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              <Phone className="size-4" aria-hidden="true" />
              {SITE.phoneDisplay}
            </a>
            <a
              href={SITE.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-foreground/25 px-7 py-3.5 text-sm transition-colors hover:border-gold hover:text-gold"
            >
              <MapPin className="size-4" aria-hidden="true" />
              Get Directions
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
