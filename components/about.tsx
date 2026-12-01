import Image from 'next/image'
import { Clock, MapPin, Phone, Star } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { SITE } from '@/lib/site'

export function About() {
  const details = [
    { icon: MapPin, label: 'Location', value: SITE.shortAddress, href: SITE.mapsUrl, external: true },
    { icon: Clock, label: 'Hours', value: `Open Daily · ${SITE.hours.replace(' Daily', '')}` },
    { icon: Phone, label: 'Reservations', value: SITE.phoneDisplay, href: SITE.phoneHref },
  ]

  return (
    <section id="about" aria-labelledby="about-title" className="py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHeading id="about-title" eyebrow="Our Story" title="Naini's Sanctuary of" accent="Beauty" />
          <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted-foreground md:text-base">
            <p>
              {"Saty's Unisex Salon has been Naini's trusted beauty destination — blending modern artistry with warm, personalised care. From everyday grooming to once-in-a-lifetime bridal transformations, our team treats every guest like family."}
            </p>
            <p>
              {"We believe luxury isn't a price tag — it's the feeling of walking out confident, radiant, and completely yourself."}
            </p>
          </div>

          <dl className="mt-10 space-y-6 border-t border-border pt-8">
            {details.map(({ icon: Icon, label, value, href, external }) => (
              <div key={label} className="flex gap-4">
                <Icon className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
                <div>
                  <dt className="text-xs uppercase tracking-[0.25em] text-gold">{label}</dt>
                  <dd className="mt-1 text-sm">
                    {href ? (
                      <a
                        href={href}
                        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        className="transition-colors hover:text-gold"
                      >
                        {value}
                      </a>
                    ) : (
                      value
                    )}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-border">
            <Image
             src="src="/images/download.jpg""
              alt="Styling stations inside Saty's Unisex Salon"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-6 left-4 flex items-center gap-3 rounded-2xl border border-border bg-background/90 px-5 py-4 backdrop-blur-md md:-left-6">
            <span className="font-serif text-3xl text-gold-soft">4.7</span>
            <span>
              <span className="flex gap-0.5" aria-label="4.7 out of 5 stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-3 fill-gold text-gold" aria-hidden="true" />
                ))}
              </span>
              <span className="text-[11px] text-muted-foreground">295+ Happy Guests</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
