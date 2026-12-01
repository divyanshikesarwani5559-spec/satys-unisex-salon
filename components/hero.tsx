import Image from 'next/image'
import { ChevronDown, Clock, Phone, Star } from 'lucide-react'
import { SITE } from '@/lib/site'

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-svh items-end overflow-hidden pb-20 pt-28 md:items-center md:pb-0">
      <Image
        src="/images/new-hero-bride.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-60"
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/40 to-background"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/30 to-transparent"
        aria-hidden="true"
      />

      <div className="relative mx-auto flex w-full max-w-7xl flex-col justify-between gap-10 px-5 md:px-8 lg:flex-row lg:items-center">
        {/* Left Side: Title, Tagline & Buttons */}
        <div className="max-w-2xl">
          <div className="flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background/50 px-4 py-1.5 text-[11px] uppercase tracking-[0.2em] text-foreground/90 backdrop-blur-sm">
              <Star className="size-3 fill-gold text-gold" aria-hidden="true" />
              4.7 · 295+ Guest Reviews
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background/50 px-4 py-1.5 text-[11px] uppercase tracking-[0.2em] text-foreground/90 backdrop-blur-sm">
              <Clock className="size-3 text-gold" aria-hidden="true" />
              {SITE.hours}
            </span>
          </div>

          <h1 className="mt-8 font-serif text-6xl font-bold leading-[0.98] text-balance sm:text-7xl lg:text-8xl">
            {"Saty's"}{' '}
            <span className="text-gold-gradient italic">Unisex Salon</span>
          </h1>

          <p className="mt-6 max-w-md text-sm leading-relaxed text-foreground/75 md:text-base">
            {"Where luxury meets perfection — Naini's most refined destination for hair artistry, skincare, bridal makeovers & organic hair spa."}
          </p>

          <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
            <a
              href="#booking"
              className="bg-gold-gradient inline-flex items-center rounded-full px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-gold/10 transition-transform hover:-translate-y-0.5"
            >
              Book Appointment
            </a>
            <a
              href={SITE.phoneHref}
              className="inline-flex items-center gap-2 rounded-full border border-foreground/25 bg-background/30 px-7 py-3.5 text-sm text-foreground backdrop-blur-sm transition-colors hover:border-gold hover:text-gold"
            >
              <Phone className="size-4" aria-hidden="true" />
              Call to Book
            </a>
          </div>
        </div>

        {/* Right Side: Bridal Photo Card + Quote Directly Below (Covers "Aurora") */}
       <div className="w-full max-w-[300px] self-center sm:max-w-[340px] lg:mr-24 lg:self-auto">
          <div className="overflow-hidden rounded-2xl border border-gold/40 bg-background/60 p-2 shadow-2xl backdrop-blur-md">
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl">
              <Image
                src="https://i.ibb.co/bjCC68GW/Screenshot-2026-12-01-225655.png"
                alt="Bridal Makeover at Saty's Unisex Salon"
                fill
                priority
                sizes="(max-width: 768px) 270px, 290px"
                className="object-cover object-top"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent"
                aria-hidden="true"
              />
            </div>
          </div>
          <p className="mt-3.5 text-center font-serif text-base italic leading-snug text-gold-gradient md:text-lg">
            {'“You are the art; we simply bring its beauty to light.”'}
          </p>
        </div>
      </div>

      <a
        href="#services"
        aria-label="Scroll to services"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce text-foreground/60 hover:text-gold"
      >
        <ChevronDown className="size-6" />
      </a>
    </section>
  )
}
