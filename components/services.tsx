'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Plus } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { SITE } from '@/lib/site'
import { cn } from '@/lib/utils'

const SERVICES = [
  {
    name: 'Hair Styling & Artistry',
    blurb: 'Precision cuts, creative colour, and finishing crafted by master stylists.',
    image: '/images/hair-styling.png',
    items: [
      ['Signature Haircut & Styling', 'Consultation, cut, blow-dry finish'],
      ['Global Hair Colour', 'Ammonia-free premium colour'],
      ['Highlights & Balayage', 'Hand-painted dimension'],
      ['Keratin Smoothening', 'Frizz-control, formaldehyde-free'],
      ['Beard Grooming & Design', 'Shape, trim, hot towel finish'],
    ],
  },
  {
    name: 'Premium Skin Radiance',
    blurb: 'Luxury facials and advanced skincare tailored to your skin.',
    image: '/images/gallery-4.png',
    items: [
      ['Gold Radiance Facial', '24K-infused glow ritual'],
      ['Hydra Cleanup', 'Deep cleanse & hydration'],
      ['De-Tan & Brightening', 'Even tone, instant luminosity'],
      ['Anti-Ageing Treatment', 'Firming & collagen boost'],
    ],
  },
  {
    name: 'Luxury Bridal Makeovers',
    blurb: 'Flawless bridal looks crafted for your unforgettable day.',
    image: '/images/gallery-3.png',
    items: [
      ['HD Bridal Makeup', 'Long-wear, camera-ready finish'],
      ['Airbrush Bridal Makeup', 'Weightless, flawless coverage'],
      ['Bridal Hairstyling', 'Buns, braids & floral detailing'],
      ['Pre-Bridal Packages', 'Skin, hair & body rituals'],
    ],
  },
  {
    name: 'Organic Hair Spa',
    blurb: 'Nourishing organic oil treatments to restore shine and health.',
    image: '/images/reel-2.png',
    items: [
      ['Organic Oil Spa', 'Warm oil massage & steam'],
      ['Anti-Dandruff Therapy', 'Scalp-balancing treatment'],
      ['Hair Fall Control Spa', 'Strengthening root ritual'],
      ['Deep Repair Mask', 'Restores softness & shine'],
    ],
  },
]

export function Services() {
  const [active, setActive] = useState(0)
  const service = SERVICES[active]

  return (
    <section id="services" aria-labelledby="services-title" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          id="services-title"
          eyebrow="The Menu"
          title="Curated"
          accent="Services"
          description="Every treatment is delivered with premium products and an artist's attention to detail."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-12">
          <div className="flex flex-col gap-3" role="tablist" aria-label="Service categories">
            {SERVICES.map((s, i) => (
              <button
                key={s.name}
                type="button"
                role="tab"
                aria-selected={active === i}
                aria-controls="service-panel"
                onClick={() => setActive(i)}
                className={cn(
                  'group flex items-start justify-between gap-4 rounded-2xl border p-5 text-left transition-all duration-300',
                  active === i
                    ? 'border-gold/50 bg-card shadow-[0_0_40px_-15px] shadow-gold/40'
                    : 'border-border bg-card/40 hover:border-gold/30 hover:bg-card/70',
                )}
              >
                <span>
                  <span
                    className={cn(
                      'block font-serif text-xl md:text-2xl',
                      active === i ? 'text-gold-soft' : 'text-foreground',
                    )}
                  >
                    {s.name}
                  </span>
                  <span className="mt-1.5 block text-xs leading-relaxed text-muted-foreground md:text-sm">
                    {s.blurb}
                  </span>
                </span>
                <Plus
                  className={cn(
                    'mt-1 size-4 shrink-0 text-gold transition-transform duration-300',
                    active === i && 'rotate-45',
                  )}
                  aria-hidden="true"
                />
              </button>
            ))}
          </div>

          <div
            id="service-panel"
            role="tabpanel"
            className="overflow-hidden rounded-3xl border border-border bg-card"
          >
            <div className="relative aspect-[16/9]">
              <Image
                key={service.image}
                src={service.image}
                alt={service.name}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="animate-in fade-in object-cover duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
              <h3 className="absolute bottom-5 left-6 font-serif text-2xl md:text-3xl">{service.name}</h3>
            </div>
            <ul className="divide-y divide-border px-6">
              {service.items.map(([title, desc]) => (
                <li key={title} className="flex items-center justify-between gap-4 py-4">
                  <div>
                    <p className="text-sm font-medium">{title}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">{desc}</p>
                  </div>
                  <a
                    href={SITE.phoneHref}
                    className="shrink-0 text-[10px] uppercase tracking-[0.3em] text-muted-foreground transition-colors hover:text-gold"
                  >
                    Enquire
                  </a>
                </li>
              ))}
            </ul>
            <div className="px-6 pb-6 pt-2">
              <a
                href={SITE.phoneHref}
                className="bg-gold-gradient inline-flex rounded-full px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                Enquire for Pricing
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
